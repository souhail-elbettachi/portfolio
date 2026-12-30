# Souhail El Bettachi, portfolio

Live: https://souhail-elbettachi.vercel.app

No framework, no API key. `build.mjs` runs by itself on Vercel and writes the text into the pages `/` and `/fr/` for search engines.

- `index.html`, `css/site.css`: page and styles
- `js/content.js`: every text, in English and French. Start here to change something
- `js/swarm.js`: the 3D tiles and the shape for each project
- `js/guide.js`: Najm, the star
- `js/main.js`: languages, themes, project sheets, BM25 search
- `vendor/three.js`: the parts of three.js that the site uses

## See it locally

    python -m http.server 8000

Then open http://localhost:8000 (opening index.html directly does not work, because the scripts are modules).

## Change things

- CVs: replace the PDFs in `cv/` and keep the names, or edit `LINKS.cv` in `js/content.js`
- Photo: replace `img/souhail.webp` (square)
- Najm's ready answers: `ANSWERS` in `js/content.js`
- Contact form: put a free web3forms.com key in `LINKS.formKey` to send directly; without it, the form opens the mail app

The demo videos in `video/` are recordings of the real apps. The fruit photo in the NutriVision demo is CC0 (Wikimedia Commons, Fruit-3882_640.jpg).

## Deployment

Vercel builds and deploys every push to `main` (settings in `vercel.json`).
