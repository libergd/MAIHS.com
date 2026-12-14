# MAIHS – Music and AI Hackathon Sweden

Website for maihs.com. Multi-page static site hosted on GitHub Pages. No build step.

## Site structure (multi-page, Tek's redesign v2)

- `index.html`: home page (hero)
- `about.html`: about MAIHS + our values
- `event.html`: the first edition, IA & AI (Indie Artists and Artificial Intelligence)
- `team.html`: the people behind MAIHS
- `faq.html`: frequently asked questions
- `contact.html`: how to reach us
- `privacy.html`, `terms.html`: legal pages
- `styles.css`, `main.js`: styling and one small script (hero/event title line fitting)
- `assets/`: logo and self-hosted fonts, Archivo and IBM Plex Mono
- `CNAME`: unchanged (`maihs.com`)

## Pre-launch to-dos

- [ ] Replace the placeholder Luma link (`https://lu.ma/YOUR_EVENT`, marked `TODO(Dina)`) with the real one. It appears in the header of every page, twice more in `index.html`, once in `event.html`, and once in each legal page.
- [ ] Swap the DL and JK monogram tiles in `team.html` for real portraits of Dina and Julia (optional).
- [ ] Add an SVG of the MAIHS logo if available. The current PNG is 191x120 and is shown in one colour (cream) on the dark header.

Copy marked `LOUIE:` in `about.html` was tightened and should get a copywriter pass.

Preview locally: `python3 -m http.server` in the repo root (the logo mask needs http, not file://).

`CNAME` points GitHub Pages to the custom domain maihs.com (managed via Strato DNS).
