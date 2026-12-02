# The World Dispatch

A daily newspaper you can **read, hear and see**. Every story comes as a 150-word brief, a full story and an easy-read key-points version, with a picture (and a text description of it), numbers and, where useful, a chart.

**Live site:** https://vineetjhabak.github.io/world-dispatch/

## What is in the page

- **Listen:** the whole edition (or any single story) is read aloud with the browser's own voice (Web Speech API). Speed and voice are adjustable.
- **Captions:** every spoken sentence is shown on screen as it is read, in a large panel with an extra-large option. The sentence being read is also highlighted in the story text. Nothing is sound-only.
- **See:** an original illustration per story, a dot-matrix world map of the day's stories, seat charts for elections, timelines, bars, score cards and market ranges. Each visual has a written description for screen readers.
- **Access panel:** text size (5 steps), light / dark / high-contrast themes, easy-to-read and dyslexia-friendly fonts, line spacing, a reading ruler, reduced motion, optional keyboard shortcuts. Preferences stay on the device.
- **By date:** pick any day (calendar, previous/next, a strip of recent days) and see the items recorded for it, with the full story, the original source and audio. Where a full edition exists for a day you can open it. The record starts on 2 Dec 2026 and grows with each edition; it is not a complete archive of every day's news and says so.
- **Ten thousand years:** about 250 hand-picked events from 8000 BCE to this week. Opens on today's date ("On this day"), with a calendar, a random-date button, and a timeline by era, theme and region. Every entry can be read aloud. Dates before 1582 follow the calendar used at the time; "c." and "traditional" are marked.
- **World press desk:** outlets from about 60 countries, tagged state-run, public, agency or independent, plus the outlets and official sources each edition actually cited and fresh headlines only from feeds that could be read that day. The desk lists outlets to open; it quotes only what was read.
- **Phone first:** bottom navigation on phones, a section sheet, swipe between stories, a contents row and text-size buttons in the reader, a three-column front page and a side-by-side lead story on large screens.
- **Landmarks, skip link, 44 px targets, focus handling** for keyboard and screen-reader use.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole page (one file, no build step). Reads `edition.json`. |
| `edition.json` | Today's edition (schema 2). |
| `daybook.json` | Dated items for the By date view, plus upcoming events. |
| `history.json` | The 10,000-year timeline (eras, themes, regions, events). |
| `press.json` | The World press desk (directory, outlets cited, fresh feeds). |
| `archive/` | Past editions, one JSON per day, and `index.json` (the list the By date view uses). |
| `tools/validate_edition.js` | Checks an edition against the rules (≤150-word briefs, 3–5 key points, https sources, AP wording, no phone/email). |
| `tools/validate_data.js` | Checks `history.json`, `daybook.json`, `press.json` and `archive/index.json` (dates, https links, story ids, no phone/email). |
| `tools/data/` | Sources for the first history/daybook files and the press-desk builder (`build_press.js`, `press_directory.js`, `press_leads.json`). |
| `tools/make_digest.js` | Turns an edition into an email (HTML + plain text) and a WhatsApp message. |
| `ROUTINE.md` | The daily routine that researches, writes, validates, publishes and sends the edition. |

## Try it locally

```bash
python3 -m http.server 8000      # then open http://localhost:8000/
node tools/validate_edition.js edition.json
node tools/validate_data.js
node tools/make_digest.js edition.json /tmp/digest
```

## Sources and limits

Stories are written in original words from the sources linked under each story. Markets and sports numbers come from data feeds and show the time they were read. US election counts are the AP's, with the AP's own time. This edition is compiled by an AI from public sources; where a fact could not be confirmed, the story says so. Market data is descriptive, not investment advice.
