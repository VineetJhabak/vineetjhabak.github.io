#!/usr/bin/env node
// Usage: [WA_NUMBER=<country code + number>] node tools/make_digest.js edition.json out_dir
// Writes out_dir/email_inline.html (compact email body: headlines + first key point + links, with a one-tap WhatsApp
// button when WA_NUMBER is set), digest.html (full formatted edition), digest.txt (plain text) and whatsapp.txt.
// WA_NUMBER comes from the environment only; it is never written to the repo.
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

const CSS = `body{margin:0;background:#F6F1E6;color:#15120D;font-family:${F};font-size:18px;line-height:1.55}.w{max-width:640px;margin:0 auto;padding:20px 16px}h1{margin:0;font-size:38px;line-height:1.05}.dl{margin:6px 0 14px;font-family:${M};font-size:12px;letter-spacing:.06em;text-transform:uppercase;border-top:2px solid #15120D;padding-top:8px}.cta{display:inline-block;background:#15120D;color:#fff!important;text-decoration:none;padding:14px 20px;border-radius:999px;font-family:${M};font-size:14px}.sm{font-size:16px;color:#5A5348}.sec{font-size:14px;font-family:${M};letter-spacing:.1em;text-transform:uppercase;margin:24px 0 4px}.st{border-top:5px solid;padding:12px 0 6px;margin-bottom:6px}.k{margin:0;font-family:${M};font-size:12px;letter-spacing:.07em;text-transform:uppercase}.st h2{margin:4px 0 8px;font-size:25px;line-height:1.15}.st h2 a{color:#15120D;text-decoration:none}.st p{margin:0 0 10px}.st li{margin:3px 0}.rd{font-family:${M};font-size:13px}.ft{margin:26px 0 0;font-size:14px;color:#5A5348;border-top:3px double #15120D;padding-top:12px}`;
let h = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The World Dispatch</title><style>${CSS}</style></head><body><div class="w">
<h1>The World Dispatch</h1>
<p class="dl">${esc(ed.editionLabel)}<br>${esc(ed.stampLabel)}</p>
<p><a class="cta" href="${esc(site)}">Read, listen and see the full edition →</a></p>
<!--TOP-->
<p class="sm">The page reads every story aloud with live captions, and has a full story, a 150-word brief and an easy-read version of each. Text size, high contrast and dyslexia-friendly settings are under “Access”.</p>`;
let t = `THE WORLD DISPATCH\n${ed.editionLabel}\n${ed.stampLabel}\n\nRead, listen and see the full edition: ${site}\n`;

function block(s, full) {
  const c = COL[s.section] || '#15120D';
  let x = `<div class="st" style="border-color:${c}"><p class="k" style="color:${c}">${esc(s.kicker)}${s.developing ? ' · developing' : ''} · ${esc(s.when)}</p>
<h2><a href="${esc(link(s))}">${esc(s.headline)}</a></h2>`;
  if (full) x += paras(s.body).map((p) => `<p>${esc(p)}</p>`).join('');
  else x += `<p>${esc(s.keyPoints[0])}</p>`;
  if (full) x += `<ul>${s.keyPoints.slice(0, 3).map((k) => `<li>${esc(k)}</li>`).join('')}</ul>`;
  x += `<p><a class="rd" style="color:${c}" href="${esc(link(s))}">Full story, audio and captions →</a></p></div>`;
  return x;
}
h += `<h2 class="sec">Front page</h2>`;
t += '\nFRONT PAGE\n';
for (const s of front) { h += block(s, true); t += `\n${s.headline.toUpperCase()}\n${paras(s.body).join('\n\n')}\n- ${s.keyPoints.slice(0, 3).join('\n- ')}\nFull story: ${link(s)}\n`; }
h += `<h2 class="sec">More from the desks</h2>`;
t += '\nMORE FROM THE DESKS\n';
for (const s of rest) { h += block(s, false); t += `\n${s.kicker}: ${s.headline}\n${s.keyPoints[0]}\n${link(s)}\n`; }
h += `<p class="ft">${esc(ed.footer)}</p></div></body></html>`;
t += `\n${ed.footer}\n`;

let w = `*The World Dispatch*\n${ed.editionLabel}\n`;
for (const s of front.concat(rest)) { const line = `\n• *${s.headline}*\n  ${s.keyPoints[0]}`; if ((w + line).length > 1700) break; w += line; }
w += `\n\nFull edition with audio and captions: ${site}`;

// The <!--TOP--> marker lets the sender add a private line (for example a WhatsApp tap link) without editing this file.
const num = (process.env.WA_NUMBER || '').replace(/\D/g, '');
let c = `<div style="font-family:Georgia,serif;font-size:18px;line-height:1.5;max-width:620px"><h1 style="margin:0 0 4px;font-size:34px">The World Dispatch</h1><p style="margin:0 0 14px;font-size:13px;letter-spacing:.05em;text-transform:uppercase">${esc(ed.editionLabel)}</p>`;
c += `<p><a href="${esc(site)}" style="display:inline-block;background:#15120D;color:#fff;text-decoration:none;padding:14px 20px;border-radius:999px">Read, listen and see the full edition →</a></p>`;
if (num) c += `<p><a href="${esc('https://wa.me/' + num + '?text=' + encodeURIComponent(w))}" style="display:inline-block;background:#1B7F4B;color:#fff;text-decoration:none;padding:14px 20px;border-radius:999px">Send today’s digest to my WhatsApp →</a></p>`;
c += `<p style="font-size:16px;color:#555">Every story has a full version, a 150-word brief and an easy-read version. The page reads aloud with live captions; text size, high contrast and dyslexia-friendly settings are under Access.</p><ol style="padding-left:22px">`;
for (const s of front.concat(rest)) c += `<li style="margin:0 0 12px"><b><a href="${esc(link(s))}" style="color:#15120D">${esc(s.headline)}</a></b><br>${esc(s.keyPoints[0])}</li>`;
c += `</ol><p style="font-size:14px;color:#555">${esc(ed.footer)}</p></div>`;
fs.writeFileSync(path.join(out, 'email_inline.html'), c);
fs.writeFileSync(path.join(out, 'digest.html'), h);
fs.writeFileSync(path.join(out, 'digest.txt'), t);
fs.writeFileSync(path.join(out, 'whatsapp.txt'), w);
console.log(`digest.html ${Buffer.byteLength(h)}B, digest.txt ${t.length} chars, whatsapp.txt ${w.length} chars (encoded link length ${encodeURIComponent(w).length})`);
