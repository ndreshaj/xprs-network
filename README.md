# XPRS Network website

- `public/`: the live pages, shared files in `assets/`, and the film frames in `film/`
- `source/site/`: what the pages are built from. Edit here, then run `node source/site/build.mjs`
- `source/film/`: the scroll film page (now at `/our-film`) and the scripts its frames were made with
- `api/enquiry.js`: emails form requests through Resend

Settings needed in Vercel: `RESEND_API_KEY` and `ENQUIRY_FROM`.
