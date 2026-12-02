# The World Dispatch

A daily newspaper you can **read, hear and see**. Every story comes as a 150-word brief, a full story and an easy-read key-points version, with a picture (and a text description of it), numbers and, where useful, a chart.

**Live site:** https://vineetjhabak.github.io/world-dispatch/

## What is in the page

- **Listen:** the whole edition (or any single story) is read aloud with the browser's own voice (Web Speech API). Speed and voice are adjustable.
- **Captions:** every spoken sentence is shown on screen as it is read, in a large panel with an extra-large option. The sentence being read is also highlighted in the story text. Nothing is sound-only.
- **See:** an original illustration per story, a dot-matrix world map of the day's stories, seat charts for elections, timelines, bars, score cards and market ranges. Each visual has a written description for screen readers.
- **Access panel:** text size (5 steps), light / dark / high-contrast themes, easy-to-read and dyslexia-friendly fonts, line spacing, a reading ruler, reduced motion, optional keyboard shortcuts. Preferences stay on the device.
- **Landmarks, skip link, 44 px targets, focus handling** for keyboard and screen-reader use.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole page (one file, no build step). Reads `edition.json`. |
| `edition.json` | Today's edition (schema 2). |
| `archive/` | Past editions, one JSON per day. |
| `tools/validate_edition.js` | Checks an edition against the rules (≤150-word briefs, 3–5 key points, https sources, AP wording, no phone/email). |
| `tools/make_digest.js` | Turns an edition into an email (HTML + plain text) and a WhatsApp message. |
| `ROUTINE.md` | The daily routine that researches, writes, validates, publishes and sends the edition. |

## Try it locally

```bash
python3 -m http.server 8000      # then open http://localhost:8000/
node tools/validate_edition.js edition.json
node tools/make_digest.js edition.json /tmp/digest
```

## Sources and limits

Stories are written in original words from the sources linked under each story. Markets and sports numbers come from data feeds and show the time they were read. US election counts are the AP's, with the AP's own time. This edition is compiled by an AI from public sources; where a fact could not be confirmed, the story says so. Market data is descriptive, not investment advice.
