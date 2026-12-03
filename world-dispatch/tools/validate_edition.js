#!/usr/bin/env node
// Usage: node tools/validate_edition.js edition.json
// Fails (exit 1) if an edition breaks the rules the page and the email digest rely on.
const fs = require('fs');
const file = process.argv[2] || 'edition.json';
const ed = JSON.parse(fs.readFileSync(file, 'utf8'));
const errs = [];
const words = (t) => String(t).trim().split(/\s+/).filter(Boolean).length;
const SECTIONS = ['world', 'india', 'business', 'science', 'health', 'sports', 'markets'];
const ART = ['ballot','dome','strait','olive','capitol','radar','skyline','bank','chip','bell','barrel','spacecraft','globe','ribbon','football','hoop','oval','cricket','chart'];
const need = (c, m) => { if (!c) errs.push(m); };

need(ed.schema === 2, 'schema must be 2');
for (const k of ['generatedAt', 'editionLabel', 'stampLabel', 'footer']) need(ed[k], 'missing ' + k);
need(Array.isArray(ed.ticker) && ed.ticker.length >= 4, 'ticker needs >= 4 items');
need(ed.markets && ed.markets.indices && ed.markets.psychology && ed.markets.movers && ed.markets.commodities, 'markets block incomplete');
need(ed.scoreboard && Array.isArray(ed.scoreboard.leagues), 'scoreboard.leagues missing');
need(Array.isArray(ed.stories) && ed.stories.length >= 12, 'need at least 12 stories');
need((ed.stories || []).filter((s) => s.front).length >= 7, 'need at least 7 front stories (the 60-second briefing lists seven)');
if (ed.config && ed.config.waNumber) errs.push('config.waNumber must NOT be in the public edition.json');

const ids = new Set(), ranks = new Set();
for (const s of ed.stories || []) {
  const t = s.id || '(no id)';
  need(/^[a-z0-9-]+$/.test(s.id || ''), t + ': id must be lowercase-hyphen');
  need(!ids.has(s.id), t + ': duplicate id'); ids.add(s.id);
  need(s.section === 'front' || SECTIONS.includes(s.section), t + ': bad section ' + s.section);
  const rk = s.section + ':' + s.rank; need(!ranks.has(rk), t + ': rank collision ' + rk); ranks.add(rk);
  for (const k of ['kicker', 'headline', 'body', 'when', 'alt']) need(s[k], t + ': missing ' + k);
  need(words(s.body) <= 150, `${t}: body is ${words(s.body)} words (max 150)`);
  need(Array.isArray(s.full) && s.full.length >= 3, t + ': full story needs >= 3 blocks');
  need(Array.isArray(s.keyPoints) && s.keyPoints.length >= 3 && s.keyPoints.length <= 5, t + ': keyPoints must be 3-5');
  for (const k of s.keyPoints || []) need(words(k) <= 30, t + ': keyPoint over 30 words');
  need(Array.isArray(s.numbers) && s.numbers.length >= 3, t + ': needs >= 3 numbers');
  need(ART.includes(s.art), t + ': unknown art motif ' + s.art);
  need(Array.isArray(s.sources) && s.sources.length > 0, t + ': needs sources');
  if (!['sports', 'markets'].includes(s.section)) need(s.sources.some((r) => r.url), t + ': needs at least one linked source');
  for (const r of s.sources || []) if (r.url) need(/^https:\/\//.test(r.url), t + ': non-https source');
  for (const sb of s.seats || []) need(sb.parts.reduce((a, p) => a + p.n, 0) === sb.total, `${t}: seats ${sb.label} do not sum to ${sb.total}`);
  for (const sb of s.seats || []) for (const p of sb.parts) need(['d','r','g','y','z','x'].includes(p.c), `${t}: seats colour ${p.c} must be one of d, r, g, y, z, x`);
  if (s.geo) need(typeof s.geo.lat === 'number' && typeof s.geo.lon === 'number' && s.geo.place, t + ': geo needs place/lat/lon');
}
// v6 fields (optional per story, but checked when present)
const TYPES = ['news', 'explainer', 'analysis', 'results', 'data', 'live', 'obituary'];
const strs = (a) => Array.isArray(a) && a.every((x) => typeof x === 'string' && x.trim());
for (const s of ed.stories || []) {
  const t = s.id || '(no id)';
  if (s.type !== undefined) need(TYPES.includes(s.type), t + ': type must be one of ' + TYPES.join(', '));
  if (s.dek !== undefined) need(typeof s.dek === 'string' && words(s.dek) >= 8 && words(s.dek) <= 40, t + ': dek must be 8-40 words');
  if (s.short !== undefined) need(typeof s.short === 'string' && words(s.short) <= 8, t + ': short must be 8 words or fewer');
  if (s.at !== undefined) need(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$/.test(s.at) && !isNaN(new Date(s.at).getTime()), t + ': at must be YYYY-MM-DD or a full ISO time with zone');
  if (s.tags !== undefined) need(strs(s.tags) && s.tags.length <= 6, t + ': tags must be up to 6 strings');
  for (const k of ['know', 'unknown']) if (s[k] !== undefined) need(strs(s[k]) && s[k].length <= 5 && s[k].every((x) => words(x) <= 35), t + ': ' + k + ' must be up to 5 strings of 35 words or fewer');
  if (s.next !== undefined) need(Array.isArray(s.next) && s.next.every((x) => x && typeof x.t === 'string' && x.t && typeof x.d === 'string'), t + ': next items need d and t');
  if (s.related !== undefined) need(strs(s.related) && s.related.every((r) => r !== s.id && (ed.stories || []).some((o) => o.id === r)), t + ': related must list other story ids in this edition');
  if (s.type === 'explainer') need((s.full || []).filter((b) => b.startsWith('## ')).length >= 3, t + ': an explainer needs at least 3 question headings in full');
}
if (ed.picks !== undefined) need(strs(ed.picks) && ed.picks.length <= 5 && ed.picks.every((r) => ids.has(r)), 'picks must be up to 5 story ids in this edition');
if (ed.quiz !== undefined) {
  need(Array.isArray(ed.quiz) && ed.quiz.length >= 3 && ed.quiz.length <= 8, 'quiz must have 3-8 questions');
  for (const [i, q] of (ed.quiz || []).entries()) {
    need(q && typeof q.q === 'string' && strs(q.o) && q.o.length >= 2 && q.o.length <= 4, `quiz ${i + 1}: needs q and 2-4 options`);
    need(q && Number.isInteger(q.a) && q.a >= 0 && q.a < (q.o || []).length, `quiz ${i + 1}: a must index an option`);
    if (q && q.id !== undefined) need(ids.has(q.id), `quiz ${i + 1}: id ${q.id} is not a story in this edition`);
  }
}
const ap = (ed.stories || []).find((s) => /us-ap/.test(s.id));
if (ap) {
  need(/as of /i.test(ap.body), 'AP story: give the AP credit-line time ("As of ...")');
  need(ap.body.includes('may have changed since'), 'AP story must say the numbers may have changed since');
  const txt = [ap.headline, ap.body, ...ap.full].join(' ');
  need(!/\b(holds?|controls?|has won control of|won control of)\b[^.]{0,30}\b(House|Senate)\b/i.test(txt), 'AP story: never say a party holds/controls a chamber');
}
const raw = fs.readFileSync(file, 'utf8');
need(!/(?<![\d.,])\d{10,12}(?![\d.,])/.test(raw.replace(/https?:\/\/[^"\s]+/g, '')), 'a 10-12 digit number (phone?) was found in edition.json');
need(!/@gmail\.com|@[a-z0-9-]+\.(com|in|org)\b/i.test(raw.replace(/@(types|nse|bse)\b/g, '')), 'email address found in edition.json');
if (errs.filter(Boolean).length) { console.error('VALIDATION FAILED:\n- ' + errs.filter(Boolean).join('\n- ')); process.exit(1); }
console.log(`OK: ${ed.stories.length} stories, ${ed.editionLabel}`);
