# Oral Exam Tracker — Production Deployment Guide

Everything in this folder is ready to host as a live, offline-capable PWA.

## Step 1 — Create Firebase Project & Firestore Database (~2 min)
1. Go to https://console.firebase.google.com/ and click **Create a project** (free Spark plan — no credit card required; disable Google Analytics to keep it fast).
2. In the left menu, open **Build → Firestore Database → Create database** (choose a nearby region such as `eur3` or `europe-west1`, start in **Test mode** or paste `firestore.rules` from this folder under the **Rules** tab and click **Publish**).
3. Open **Project Settings (gear icon) → General → Your apps → Web (`</>`)**, register the app, and copy the 6 fields of `firebaseConfig`.

## Step 2 — Paste Your Keys into `config.js` (~30 sec)
Open `config.js` in any text editor and paste your 6 `FIREBASE_CONFIG` values:
- Optionally set `ACCESS_TOKEN` (e.g. `"kasr2026"`) so only links ending in `?k=kasr2026` can open the app.
- Optionally change `ADMIN_PIN` (default `"2026"`).

## Step 3 — Host the Folder (~1 min, Pick Any Free Static Host)
- **Fastest (Zero CLI — Netlify Drop):** Go to https://app.netlify.com/drop and drag-and-drop this unzipped folder. You get an instant HTTPS URL.
- **GitHub Pages:** Upload the files in this folder to a GitHub repo and enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Firebase Hosting (CLI):** Run `npm i -g firebase-tools && firebase login && firebase init hosting` (choose your project, keep `public: "."`, don't overwrite `index.html`), then `firebase deploy`.

## Step 4 — Initialize the Exam Roster (~20 sec)
1. Open your live HTTPS link on your phone. Confirm the top pill shows **Live Synced** (green).
2. Tap **Admin** → enter PIN `2026` → **Roster** tab → tap **Load Default 45 Students** (or upload a standardized CSV for a future exam date).
3. Share the link in your organizers' WhatsApp/Telegram group! Organizers can tap **Add to Home Screen** for a full-screen AMOLED app experience.

## Step 5 — After the Exam
- Export **Results CSV** and **Audit Log CSV** from **Admin → Export**.
- In Firebase Console → **Firestore → Rules**, change `allow write: if true;` to `allow write: if false;` to freeze the records.
