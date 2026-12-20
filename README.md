# WikiClone

A Wikipedia-style encyclopedia. Articles are written in a small wikitext syntax (headings, bullet lists, bold/italic, `[[internal links]]`), shown with an infobox, contents box, references and categories. Links to pages that do not exist yet are red, like on Wikipedia. Built with HTML + Tailwind, Express and MongoDB.

## Structure

```
Frontend/                 index, article, search
  Admin/                  login, dashboard, articles (create / edit / delete)
  Js/                     main, Wikitext, SiteShell, Auth, HeaderAuth, search, Home, Article, Search
backend_wiki/             REST API (server.js + src/)
```

## Run locally

```bash
cd backend_wiki
npm install
cp .env.example .env
npm run seed
npm start
```

Open `Frontend/index.html` with Live Server. Admin login: `Frontend/Admin/login.html` (email and password from `.env`).

## Deploy

1. MongoDB Atlas for the database.
2. Backend on Render or Railway: root directory `backend_wiki`, build `npm install`, start `npm start`, variables `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`; run `npm run seed` once.
3. Set `PROD_API` at the top of `Frontend/Js/main.js` to your backend URL, then publish `Frontend/` on GitHub Pages.
