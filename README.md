# Souhail El Bettachi, portfolio

Live: https://souhail-elbettachi.vercel.app

A static site: no build step, no server, no API key.

- `index.html`, `css/site.css`: page and styles
- `js/content.js`: every text, in English and French. Start here to change something
- `js/swarm.js`: the 3D tiles and the shape for each project
- `js/guide.js`: Najm, the star
- `js/main.js`: languages, themes, project sheets, BM25 search
- `vendor/three.js`: the parts of three.js that the site uses

## See it locally

    python -m http.server 8000

Then open http://localhost:8000 (opening index.html directly does not work, because the scripts are modules).

## Add your CV

Create a `cv` folder, put the PDFs in it, and write their paths in `LINKS.cv` at the top of `js/content.js`. The buttons appear by themselves.

## Deployment

Vercel deploys every push to `main`. Framework preset: Other, no build command.
