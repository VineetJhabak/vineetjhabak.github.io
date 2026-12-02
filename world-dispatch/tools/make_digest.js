#!/usr/bin/env node
// Usage: node tools/make_digest.js edition.json out_dir
// Writes out_dir/digest.html (email), digest.txt (plain-text email alternative) and whatsapp.txt (<= 1,900 chars).
// The page URL comes from edition.config.siteUrl. No phone numbers or email addresses are read or written here.
const fs = require('fs'), path = require('path');
const ed = JSON.parse(fs.readFileSync(process.argv[2] || 'edition.json', 'utf8'));
const out = process.argv[3] || '.';
fs.mkdirSync(out, { recursive: true });
const site = (ed.config && ed.config.siteUrl) || '';
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const paras = (s) => String(s).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
const order = ['front', 'world', 'india', 'business', 'science', 'health', 'sports', 'markets'];
const front = ed.stories.filter((s) => s.front).sort((a, b) => a.rank - b.rank);
const rest = ed.stories.filter((s) => !s.front).sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section) || a.rank - b.rank);
const link = (s) => site + '#s-' + s.id;
const COL = { world: '#2447C9', india: '#B8400A', business: '#0A7550', science: '#6538B5', health: '#B01E55', sports: '#9A5200', markets: '#0A6B7C' };
const F = "Georgia,'Times New Roman',serif", M = "Menlo,Consolas,monospace";

let h = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The World Dispatch</title></head>
<body style="margin:0;background:#F6F1E6;color:#15120D;font-family:${F};font-size:18px;line-height:1.55">
<div style="max-width:640px;margin:0 auto;padding:20px 16px">
<h1 style="margin:0;font-size:38px;line-height:1.05;font-family:${F}">The World Dispatch</h1>
<p style="margin:6px 0 14px;font-family:${M};font-size:12px;letter-spacing:.06em;text-transform:uppercase;border-top:2px solid #15120D;padding-top:8px">${esc(ed.editionLabel)}<br>${esc(ed.stampLabel)}</p>
<p style="margin:0 0 18px"><a href="${esc(site)}" style="display:inline-block;background:#15120D;color:#fff;text-decoration:none;padding:14px 20px;border-radius:999px;font-family:${M};font-size:14px;min-height:44px">Read, listen and see the full edition →</a></p>
<p style="margin:0 0 20px;font-size:16px;color:#5A5348">The page reads every story aloud with live captions, and has a full story, a 150-word brief and an easy-read version of each. Text size, high contrast and dyslexia-friendly settings are under “Access”.</p>`;
let t = `THE WORLD DISPATCH\n${ed.editionLabel}\n${ed.stampLabel}\n\nRead, listen and see the full edition: ${site}\n`;

function block(s, full) {
  const c = COL[s.section] || '#15120D';
  let x = `<div style="border-top:5px solid ${c};padding:12px 0 6px;margin-bottom:6px"><p style="margin:0;font-family:${M};font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:${c}">${esc(s.kicker)}${s.developing ? ' · developing' : ''} · ${esc(s.when)}</p>
<h2 style="margin:4px 0 8px;font-size:25px;line-height:1.15"><a href="${esc(link(s))}" style="color:#15120D;text-decoration:none">${esc(s.headline)}</a></h2>`;
  if (full) x += paras(s.body).map((p) => `<p style="margin:0 0 10px">${esc(p)}</p>`).join('');
  else x += `<p style="margin:0 0 10px">${esc(s.keyPoints[0])}</p>`;
  if (full) x += `<ul style="margin:0 0 10px;padding-left:20px">${s.keyPoints.slice(0, 3).map((k) => `<li style="margin:3px 0">${esc(k)}</li>`).join('')}</ul>`;
  x += `<p style="margin:0 0 14px"><a href="${esc(link(s))}" style="color:${c};font-family:${M};font-size:13px">Full story, audio and captions →</a></p></div>`;
  return x;
}
h += `<h2 style="font-size:14px;font-family:${M};letter-spacing:.1em;text-transform:uppercase;margin:22px 0 4px">Front page</h2>`;
t += '\nFRONT PAGE\n';
for (const s of front) { h += block(s, true); t += `\n${s.headline.toUpperCase()}\n${paras(s.body).join('\n\n')}\n- ${s.keyPoints.slice(0, 3).join('\n- ')}\nFull story: ${link(s)}\n`; }
h += `<h2 style="font-size:14px;font-family:${M};letter-spacing:.1em;text-transform:uppercase;margin:26px 0 4px">More from the desks</h2>`;
t += '\nMORE FROM THE DESKS\n';
for (const s of rest) { h += block(s, false); t += `\n${s.kicker}: ${s.headline}\n${s.keyPoints[0]}\n${link(s)}\n`; }
h += `<p style="margin:26px 0 0;font-size:14px;color:#5A5348;border-top:3px double #15120D;padding-top:12px">${esc(ed.footer)}</p></div></body></html>`;
t += `\n${ed.footer}\n`;

let w = `*The World Dispatch*\n${ed.editionLabel}\n`;
for (const s of front.concat(rest)) { const line = `\n• *${s.headline}*\n  ${s.keyPoints[0]}`; if ((w + line).length > 1700) break; w += line; }
w += `\n\nFull edition with audio and captions: ${site}`;

fs.writeFileSync(path.join(out, 'digest.html'), h);
fs.writeFileSync(path.join(out, 'digest.txt'), t);
fs.writeFileSync(path.join(out, 'whatsapp.txt'), w);
console.log(`digest.html ${Buffer.byteLength(h)}B, digest.txt ${t.length} chars, whatsapp.txt ${w.length} chars (encoded link length ${encodeURIComponent(w).length})`);
