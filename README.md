# MAIHS – Music and AI Hackathon Sweden

Website for maihs.com. Single-page static site hosted on GitHub Pages. No build step.

## MAIHS redesign v2 (by Tek)

This branch replaces the previous `index.html` with Tek's redesign v2: a new poster-style single page at the repo root, with self-hosted fonts.

- `index.html`: new one-page site (Idea, Event, Team, FAQ, Contact)
- `privacy.html`, `terms.html`: legal pages, restyled to match the redesign (new files)
- `styles.css`, `main.js`: styling and one small script (new files)
- `assets/`: logo and self-hosted fonts, Archivo and IBM Plex Mono (new)
- `CNAME`: unchanged (`maihs.com`)

## Pre-launch to-dos

- [ ] Replace the placeholder Luma link (`https://lu.ma/YOUR_EVENT`, marked `TODO(Dina)`) with the real one. It appears 3 times in `index.html` and once in each legal page.
- [ ] Swap the DL and JK monogram tiles for real portraits of Dina and Julia.
- [ ] Add an SVG of the MAIHS logo if available. The current PNG is 191x120 and is shown in one colour (cream) on the dark header.

Copy marked `LOUIE:` in `index.html` was tightened and should get a copywriter pass.

Preview locally: `python3 -m http.server` in the repo root (the logo mask needs http, not file://).

`CNAME` points GitHub Pages to the custom domain maihs.com (managed via Strato DNS).
