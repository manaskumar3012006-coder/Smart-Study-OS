# Deploy Smart Study OS on Vercel

This repository is pre-configured for **zero-dependency static hosting on Vercel** while keeping the core **C++14 OOP console app** and **local `tasks.txt` server** (`ui/server.js`) intact.

## How It Works on Vercel
- `vercel.json` runs `node scripts/build_vercel.js` (zero `npm install` needed).
- Output directory: `vercel_dist/` containing:
  - `index.html` (with inline SVG favicon & SEO metadata)
  - `styles.css`
  - `engine-browser.js` (full DSA/OOP engine + `localStorage` persistence pre-seeded from `tasks.txt`)
  - `app.js`
- All features work live in the browser without needing a writable server filesystem.

## Deploy via GitHub + Vercel (Recommended)
1. Push this project to your GitHub repo (`https://github.com/manaskumar3012006-coder/Smart-Study-OS.git`).
2. Go to [vercel.com/new](https://vercel.com/new) and import `Smart-Study-OS`.
3. Leave settings as detected from `vercel.json` (**Framework Preset: Other**, **Build Command: `node scripts/build_vercel.js`**, **Output Directory: `vercel_dist`**) and click **Deploy**.

## Local Development
- **Local `tasks.txt`-synced web server:** Double-click `start_ui.bat` or run `node ui/server.js` → `http://localhost:3847`
- **C++14 Console App:** `g++ -std=c++14 main.cpp -o SmartStudyOS.exe && ./SmartStudyOS.exe`
- **Rebuild static Vercel bundle manually:** `node scripts/build_vercel.js`
