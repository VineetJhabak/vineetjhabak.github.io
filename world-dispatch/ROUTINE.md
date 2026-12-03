# Daily routine — The World Dispatch

This is the checklist the scheduled run follows each morning. Contact details (email address, WhatsApp number) are **never** stored in this repository; they are given to the scheduled task itself.

## 0. Set up
1. Clone this repo (`vineetjhabak/vineetjhabak.github.io`), work in `world-dispatch/`.
2. Read `edition.json` (yesterday's edition) for the structure, the id list and the edition number.

## 1. Gather (fresh, not from memory)
- **World / India / science / health:** WebSearch for each running story and for the day's top stories. WebFetch the best sources. Put today's date in queries.
- **Markets:** InvestSights `get_market_overview` and `get_market_digest` → fill `ticker`, `markets.indices`, `psychology`, `movers`, `commodities`.
- **Sports:** `fetch_sports_data` for scores of the leagues in `scoreboard.leagues` → fill `scoreboard` and the sports stories.
- **US election counts:** call `us_election_info` again for the House and the Senate (`shows_results_card: false`). Never reuse yesterday's AP numbers.

## 2. Write the edition (`edition.json`, schema 2)
Per story: `id, section, front, rank, kicker, headline, body, keyPoints[3-5], numbers[3-4 {v,l}], full[], visuals[], art, alt, why, geo{place,lat,lon}, special, developing, when, sources[{name,url}], seats[], note`.

- `body` is the **brief: 150 words at most**, paragraphs split by a blank line.
- `full` is the full story: an array of blocks. A block starting with `## ` is a heading, one starting with `- ` is a bullet, anything else is a paragraph. Aim for 200–650 words.
- `art` is one of: ballot, dome, strait, olive, capitol, radar, skyline, bank, chip, bell, barrel, spacecraft, globe, ribbon, football, hoop, oval, cricket, chart. `alt` describes the picture in words.
- `visuals` types: `timeline`, `bars`, `stack`, `stances`, `scores`, `ranges`, `movers`. Give a text version of anything a chart shows.
- `geo` pins the story on the map (lat/lon of the place). Omit it for stories with no place.
- Keep the front page to about 8–11 stories (`front: true`, unique `rank`), plus the desks. **At least 7 stories must be `front: true`**: the page's 60-second briefing lists the 7 best-ranked front stories (kicker + headline), and the swipe view and desk rails use every story's `kicker`, `headline`, `body` (its first paragraph is the swipe summary), `numbers` (at least 1; the first one is shown on rows and rails) and `why`. Add `seats` (hemicycle) or a `bars`/`stack` visual where the numbers allow; those stories also appear in the front page's “The day in charts” row. `seats` parts use colours `d, r, g, y, z, x`. Retire stories that are no longer news; keep running stories only if there is something new.
### Front-page and story-page structure (v6, modelled on the big news sites)
The page is laid out like a newspaper front: a red **Developing** strip, the **lead package** (headline, standfirst, "What we know", "More on this story" links), the next three front stories beside it, a **Latest** column, **Editors' picks**, **Explained**, desk containers, scores and markets widgets, the **daily quiz**, and a site-map footer. Story pages show a standfirst, byline with update time, "What we know / what we don't know yet", "What's next", topics, "More on this story" and "How the world's press headlined it". Fill these fields every run (all are checked by `validate_edition.js` when present):
- `dek` (every story): a one-sentence standfirst, 8–40 words, that adds to the headline instead of repeating it.
- `type`: leave it out for plain news; `explainer`, `results` (sports), `data` (markets), `analysis`, `live` or `obituary` otherwise. Never label our own text "Opinion".
- `at` (every story): the date of the story's newest development, `YYYY-MM-DD`, or a full ISO time with a zone only when a source gave the time. The Latest column sorts by it.
- `tags` (every story): 2–4 topics, reused across stories where they really match ("Ukraine war", "RBI", "Climate"). They drive topic pages and "More on this story".
- `short`: a 3–6-word label for each developing story (shown in the Developing strip).
- `know` / `unknown`: up to 3 short bullets each for developing and contested stories. `unknown` must name real gaps (unverified claims, missing tolls, undisclosed terms).
- `next`: dated next steps `{d, t}` where the sources give one (votes, decisions, fixtures, deadlines).
- `related`: story ids to link explicitly (for example a story and its explainer).
- **Explainers:** add 1–2 a day on the biggest stories (`type: "explainer"`, kicker "<Desk> · Explained", headline starting "Explained:"). `full` is question-and-answer: at least 3 `## Question?` headings, each answered only from facts in today's sourced stories. Give explainers a non-front rank such as 20.
- Edition level: `picks` (up to 5 story ids, chosen for depth, never "most read") and `quiz` (5–6 questions `{q, o[2–4], a, why, id}` taken only from today's stories; `a` is the index of the right option).
- Press desk: in `tools/data/press_leads.json`, give each lead item a `sid` when it is about a story in today's edition. The story page lists those headlines under "How the world's press headlined it".

- Update `editionLabel` (**increment the number, new date**), `stampLabel` (time compiled, IST, and AP credit-line time), `generatedAt` (ISO time), and `config.siteUrl` (leave as is).

### Rules that are not optional
- **Copyright:** write everything in your own words. Quote at most one short phrase (under 15 words) per source. No lyrics, no article paragraphs.
- **AP election numbers:** write "As of <AP credit-line time>, AP's count shows…" and say the figures may have changed since. Never say a party holds or controls a chamber. "Majority reached" is a label worked out from AP's counts, not an AP call. Do not calculate from the numbers. If seats are counted as won for no party, say AP's results do not say why or which way.
- **Unconfirmed claims** (especially from warring parties) are attributed and labelled as such. If a fact could not be verified, the story says so.
- **No photos of real people**, no remote images. Pictures are the generated illustrations.
- **Privacy:** no phone number or email address anywhere in this repo.

## 2b. Refresh the date, history and press data (new in v3)
The page has three more data files next to `edition.json`. Update them every run; the page reads them as they are.

1. **`daybook.json` (By date).** Append one entry to `days` for today: `{date: "YYYY-MM-DD", items: [{sec, t, x, id?, s?: {n, u}}]}` with 4–10 items, one per notable story of the day (`t` ≤ 110 characters, `x` ≤ 320, `id` = the story id in today's edition when there is one, `s` = the best original source with an https URL). Use only things you actually read today. Remove entries from `upcoming` whose date has passed and add newly known scheduled events (`{date, t, x, sec, id?}`). Keep `days` sorted by date. Do not rewrite old days.
2. **`archive/`.** Copy `edition.json` to `archive/edition-YYYY-MM-DD.json` and add `{date, label, file, lead}` (lead = the lead story's headline) at the top of `archive/index.json`. The newest date must equal the newest `daybook` day.
3. **`history.json` (10,000 years).** Mostly static. Add an event only if something this week will matter in 10 years: `{y, m, d, p: "d", cat, reg, t, x}` (see `cats` and `regs` in the file; `p`: `d` exact day, `y` year only, `c` circa, `t` traditional). If an old entry is wrong, fix it. Never invent a date: if you are not sure of an ancient date, mark it `c` or `t`.
4. **`press.json` (World press desk).** Two inputs live in `tools/data/`: `press_directory.js` (outlets by country; edit it only to add or fix outlets, with https homepage URLs) and `press_leads.json` (the day's headlines and the cross-outlet coverage list).
   - **`leads`:** one block per outlet `{n, c (country name exactly as in the directory), u, how, items: [{t, u, at?}]}`. Read each outlet two ways, in this order: WebFetch its public feed or front page if reachable (say so in `how`), otherwise WebSearch with `allowed_domains` set to that outlet and keep only items dated today or yesterday (say “Headlines seen in web-search results” in `how`). Record 3–8 items per outlet. `t` is your own paraphrase, `u` the article's https URL, `at` the ISO time only when the page or search result showed one (otherwise leave it out). Never list a headline or URL you did not see. Skip outlets that block readers (BBC, The Hindu, Deutsche Welle) or reject search (several large papers did on 2 Dec) and say so in the run report; never work around a block.
   - **`coverage`:** stories that outlets in at least two countries carried that day: `{t, sid?, o: [{n, c}]}` (`sid` = the story id in today's edition when there is one). The page links `sid` to the story and uses it for each story's “Who reported this” box. Only list an outlet if you saw that story on it.
   - `tools/data/press_leads_src.js` is the 2 Dec generator (it shows the shapes); for later days editing `press_leads.json` directly is fine.
   Then rebuild:
   ```bash
   node tools/data/build_press.js edition.json tools/data/press_directory.js tools/data/press_leads.json press.json
   ```
   `build_press.js` stops with `UNMATCHED outlet …` if today's edition cites an outlet it has no rule for: add a line to `RULES` in `tools/data/build_press.js` (regex, display name, country) and run it again.
5. **Check:** `node tools/validate_data.js` must print `OK`.

`tools/data/history_src.js` and `daybook_src.js` are the hand-written sources the first versions of `history.json` and `daybook.json` were generated from. After v3 the JSON files are the source of truth; edit them directly.

## 3. Check
```bash
node tools/validate_edition.js edition.json   # must print OK
node tools/validate_data.js                   # must print OK (history, daybook, press, archive)
```
Fix every failure before going on. Then open `index.html` through a local server and check, at phone width: the front page, one full story, the listen/caption bar, By date (today and yesterday), History (today's date) and World press.

## 4. Publish
1. Make sure `archive/edition-YYYY-MM-DD.json` and `archive/index.json` are updated (step 2b).
2. `git add world-dispatch && git commit` (message: `Edition No. N — <date>`) and push to `main`. GitHub Pages then serves https://vineetjhabak.github.io/world-dispatch/ within a minute or two.
3. Republish the private claude.ai page with the new `edition.json`, `daybook.json`, `press.json`, `history.json` and `archive/` (the `edition.json` there also carries the owner's WhatsApp number in `config.waNumber`; that copy is never committed).

## 5. Deliver
1. `WA_NUMBER=<number from the task prompt> node tools/make_digest.js edition.json /tmp/digest` → `email_inline.html`, `digest.html`, `digest.txt`, `whatsapp.txt`.
2. **Email:** send `email_inline.html` as the `htmlBody` (and `digest.txt` as `body`) through the Gmail connector. Subject: `The World Dispatch — <editionLabel>`. Attachments by file reference are not reliable; the body already carries every headline, key point and link, and the page holds the full stories.
3. **WhatsApp:** no connector can send WhatsApp automatically on the free tier. The `email_inline.html` button is the one-tap `https://wa.me/<number>?text=<url-encoded whatsapp.txt>` link; repeat that link in the run summary. (A paid WhatsApp connector, such as Bird or Sent, would make this fully automatic.)

## 6. Report
End the run with 3 lines: edition number, how many stories, and anything unconfirmed or skipped (for example a feed that failed).
