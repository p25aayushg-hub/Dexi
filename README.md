# Dexi: website, app and backend

University project (Team 9, University of Münster). Prototype, not a medical device.

## What is in this folder

| Path | What it is |
|---|---|
| `index.html` | **The website = the working app.** Laptop: full window with a menu on the left. Phone: normal app |
| `about.html` | Short page about the idea, personas, pricing, research and team |
| `app.js`, `app.css` | All app logic and styles: login, map, daily challenge, 10 playable games, profile |
| `tasks.js`, `tasks.json` | Task database. **Generated, do not edit by hand** |
| `backend/api.mjs` | **The backend**: accounts, login sessions, saved progress (see "Backend" below) |
| `netlify/functions/api.mjs` | Runs the backend on Netlify, with Netlify Blobs as the database |
| `backend/local-server.mjs` | Runs the site and backend on your own computer |
| `netlify.toml`, `package.json` | Settings so Netlify finds the backend |
| `tools/taskdb.py` | The single source for all tasks. Edit, then run `python3 tools/taskdb.py` |
| `assets/` | Logo, icons, Inter font (hosted here, not loaded from Google) |

## Backend

- **Accounts**: username (3 to 24 characters) and password (at least 6). Passwords are stored only as a salted scrypt hash, never in plain text.
- **Login sessions**: random 256-bit token, valid 30 days. The server only stores a SHA-256 hash of each token.
- **Saved progress**: the whole app state (journey, tasks, games, records, settings) is saved on the server about 1 second after every change, and loaded on login on any device. The app also keeps a copy in the browser, so it works offline and syncs when it is back online.
- **Safety**: 8 wrong passwords lock that username for 10 minutes. Users can delete their account and all data in Profile.
- **No server?** If the site runs without the backend (e.g. the Claude link, or a plain static host), the app notices and runs in browser-only mode with no login.

API: `GET /api/health`, `POST /api/signup`, `POST /api/login`, `POST /api/logout`, `GET /api/me`, `GET/PUT /api/state`, `DELETE /api/account`, `GET /api/stats` (user count only).

## Put it online for free (with the backend)

The backend needs Netlify to *build* the site, so use one of these two ways.

**Way 1: GitHub + Netlify (most reliable, about 10 minutes)**
1. Make a free account on github.com. Click **New repository**, name it `dexi`, set it to Public or Private, create it.
2. Click **uploading an existing file**. Drag in everything from this folder (keep the folders). Click **Commit changes**.
3. Make a free account on netlify.com (sign up with GitHub).
4. In Netlify: **Add new project → Import an existing project → GitHub → dexi**. Leave all settings as they are and click **Deploy**.
5. After about a minute you get a link like `https://something.netlify.app`. Rename it under **Project configuration → Change project name**.

**Way 2: Netlify Drop while logged in (quicker, try first)**
Log in at netlify.com, then drag this folder onto app.netlify.com/drop. Netlify sees `package.json` and builds it.

**How to check the backend works:** open your link. If you see the **"Welcome to Dexi" login screen**, the backend is running. If it opens straight on the start screen with no login, the backend was not deployed: use Way 1.

Where is the data? In Netlify: your project → **Blobs** (store name `dexi`).

## Run it on your own computer

Needs Node.js 18 or newer: `node backend/local-server.mjs`, then open http://localhost:8080. Data goes into the `data/` folder.

## Handy links once online

`…/#games` opens straight on the games page, `…/#lena` and `…/#jacob` start the persona demos, `…/#en` and `…/#de` set the language.

## Good to know

- **Demo buttons**: start screen has "Try the games right away", "As Lena" and "As Jacob". Profile → "For the presentation" has more.
- **Tilt Trail** uses the phone's motion sensor (iPhone asks for permission). On a laptop you drag the ball or use arrow keys.
- **Payments and reminders are simulated.** Real push notifications and payments need a native app.
- **This is a demo**: tell testers to use a made-up name and no real health data. Before real patients use it in Germany you would need an Impressum, a privacy policy, a data processing agreement and a therapist review of the exercise texts.
