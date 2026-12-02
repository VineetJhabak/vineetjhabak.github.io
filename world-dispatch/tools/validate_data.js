#!/usr/bin/env node
// Usage: node tools/validate_data.js [dir]   (default: current directory = world-dispatch/)
// Checks history.json, daybook.json, press.json and archive/index.json against the rules the page relies on.
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || '.');
const rd = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const errs = [];
const need = (c, m) => { if (!c) errs.push(m); };
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s + 'T00:00:00Z').getTime()) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
const https = (u) => typeof u === 'string' && /^https:\/\//.test(u);
const DIM = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const ed = rd('edition.json');
const ids = new Set((ed.stories || []).map((s) => s.id));

// ── history.json
const H = rd('history.json');
need(Array.isArray(H.eras) && H.eras.length >= 8, 'history: eras missing');
need(H.cats && H.regs && H.calendarNote, 'history: cats/regs/calendarNote missing');
const seenEv = new Set();
for (const e of H.events || []) {
  const t = `history ${e.y} ${e.t}`;
  need(Number.isInteger(e.y) && e.y >= -8000 && e.y <= 2100, t + ': bad year');
  need(['c', 'd', 'y', 't'].includes(e.p), t + ': p must be c, d, y or t');
  need(H.cats && H.cats[e.cat], t + ': unknown cat ' + e.cat);
  need(H.regs && H.regs[e.reg], t + ': unknown reg ' + e.reg);
  need(e.t && e.x && e.t.length <= 90 && e.x.length <= 320, t + ': title/text missing or too long');
  if (e.d) need(e.m >= 1 && e.m <= 12 && e.d >= 1 && e.d <= DIM[e.m - 1], t + ': bad month/day');
  if (e.m && !e.d) need(e.m >= 1 && e.m <= 12, t + ': bad month');
  if (e.p === 'd') need(e.m && e.d, t + ': exact-day event needs m and d');
  const k = e.y + '|' + e.t; need(!seenEv.has(k), t + ': duplicate'); seenEv.add(k);
}
need((H.events || []).length >= 200, 'history: fewer than 200 events');

// ── daybook.json
const D = rd('daybook.json');
need(D.note, 'daybook: note missing');
let prev = '';
for (const d of D.days || []) {
  need(isDate(d.date), 'daybook: bad date ' + d.date);
  need(d.date > prev, 'daybook: days must be sorted and unique at ' + d.date); prev = d.date;
  need(Array.isArray(d.items) && d.items.length >= 1, 'daybook ' + d.date + ': no items');
  for (const it of d.items || []) {
    const t = 'daybook ' + d.date + ' ' + it.t;
    need(it.sec && it.t && it.x, t + ': sec/t/x required');
    need(it.t.length <= 110 && it.x.length <= 320, t + ': too long');
    if (it.s) need(it.s.n && https(it.s.u), t + ': source needs name and https url');
  }
}
for (const u of D.upcoming || []) { need(isDate(u.date), 'daybook upcoming: bad date ' + u.date); need(u.t && u.x && u.sec, 'daybook upcoming: t/x/sec required'); if (u.id) need(ids.has(u.id), 'daybook upcoming: unknown story id ' + u.id); }
const lastDay = (D.days || []).slice(-1)[0];
need(lastDay, 'daybook: no days');

// ── press.json
const R = rd('press.json');
need(isDate(R.read), 'press: read date missing');
need(Array.isArray(R.countries) && R.countries.length >= 40, 'press: directory too small');
for (const c of R.countries || []) for (const o of c.outlets) { need(o.n && https(o.u), `press ${c.c}/${o.n}: name and https url required`); if (o.k) need(R.kinds[o.k], `press ${o.n}: unknown kind ${o.k}`); }
for (const c of R.seen || []) for (const o of c.outlets) for (const it of o.items) { need(ids.has(it.id), `press seen ${o.n}: unknown story id ${it.id}`); if (it.u) need(https(it.u), `press seen ${o.n}: url must be https`); }
const ctry = new Set(R.countries.map((c) => c.c));
for (const cv of R.coverage || []) { need(cv.t && Array.isArray(cv.o) && cv.o.length >= 2, 'press coverage ' + cv.t + ': needs t and at least 2 outlets'); for (const o of cv.o || []) need(o.n && ctry.has(o.c), 'press coverage ' + cv.t + ': unknown country ' + (o && o.c)); }
for (const l of R.leads || []) need(ctry.has(l.c), 'press lead ' + l.n + ': country ' + l.c + ' is not in the directory');
for (const l of R.leads || []) { need(l.n && l.c && l.how && https(l.u), 'press lead ' + l.n + ': n/c/how/u required'); for (const it of l.items) { need(it.t && https(it.u) && (it.at === undefined || !isNaN(new Date(it.at).getTime())), 'press lead ' + l.n + ': item needs t and an https u; at is optional but must be ISO if given'); } }

// ── archive
const A = rd('archive/index.json');
need(Array.isArray(A) && A.length >= 1, 'archive: index empty');
for (const a of A) { need(isDate(a.date) && a.label && a.lead, 'archive entry incomplete ' + JSON.stringify(a)); need(fs.existsSync(path.join(dir, a.file || 'x')), 'archive file missing ' + a.file); }
need(A[0] && A[0].date === ((lastDay || {}).date), 'archive: newest entry (' + (A[0] || {}).date + ') should match the newest daybook day (' + (lastDay || {}).date + ')');

// ── privacy: no email or phone number in any public data file
for (const f of ['history.json', 'daybook.json', 'press.json', 'archive/index.json', 'edition.json']) {
  const txt = fs.readFileSync(path.join(dir, f), 'utf8');
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}/.test(txt)) errs.push(f + ': looks like it contains an email address');
  if (/(?<![\d.])(?:\+?91[ -]?)?[6-9]\d{9}(?![\d])/.test(txt.replace(/https?:\/\/[^"\s]+/g, ''))) errs.push(f + ': looks like it contains a phone number');
}

if (errs.length) { console.error('DATA VALIDATION FAILED:\n- ' + errs.join('\n- ')); process.exit(1); }
console.log(`OK  history ${H.events.length} events · daybook ${D.days.length} days (${lastDay.date}) · press ${R.countries.length} countries, ${R.seen.length} with sources, ${R.leads.length} fresh feeds · ${(R.coverage||[]).length} coverage topics · archive ${A.length} edition(s)`);
