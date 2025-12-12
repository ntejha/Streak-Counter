# 🟡 Streak Counter

A tiny app to help me (and maybe you) show up every day — one tap at a time.

This project started because I wanted something extremely simple:
**Open the app → tap once → my streak goes up → I get a short motivational line powered by Gemini.**
No accounts, no analytics, no complications. Just consistency.

---

## ✨ What this app does

* Tracks your daily streak locally in your browser (using `localStorage`).
* Shows a big friendly counter.
* Every time you hit **+1**, it sends the number of days to a tiny backend function.
* The backend asks **Gemini AI** to generate a short, friendly motivational message.
* Message appears instantly under your counter.

That's it. Nothing more. No distractions.

---

## 🏗️ Tech Stack

**Frontend:**

* React (Vite)
* Minimal styles, mobile-friendly
* Stores streak locally
* Calls `/api/motivate` after each increment

**Backend:**

* Vercel Serverless Function
* Node.js
* Calls Gemini API using your secret key (kept server-side)

---

## 📁 Project Structure

```
Streak-Counter/
│
├─ frontend/          # React app
│   ├─ src/App.jsx
│   └─ ...
│
├─ api/
│   └─ motivate.js    # serverless function hitting Gemini
│
├─ vercel.json        # routing + build settings
└─ README.md
```

---

## 🚀 Running Locally

### 1. Frontend

```
cd frontend
npm install
npm run dev
```

### 2. Backend (via Vercel dev)

From the root of the repo:

```
vercel dev
```

This runs both:

* The Vite frontend
* Your `/api/motivate` backend

---

## 🔑 Environment Variables (on Vercel)

Go to **Vercel → Project Settings → Environment Variables** and add:

```
GEMINI_API_KEY=your_key_here
GEMINI_API_URL=https://your-gemini-endpoint/v1/generate
```

Vercel will inject these into your serverless functions automatically.
Nothing sensitive ever touches the frontend.

---

## 🌐 Deployment

Once the repo is connected to Vercel:

1. Push to GitHub
2. Vercel builds the frontend
3. Deploys serverless APIs
4. You get a live URL like:

```
https://streak-counter.vercel.app
```

Tap → Streak goes up → Motivation delivered.

---

## 🎯 Motivation for building this

I wanted something:

* fast
* minimal
* personal
* not bloated like Duolingo or habit trackers

Just a single, satisfying tap each day.

If this repo helps someone else stay consistent too, even better.

---

## 🛠️ Roadmap (things I may or may not add)

* Offline fallback motivational quotes
* Installable PWA (like a native app)
* Animated streak calendar
* Daily reminders
* Badges for milestones

---

## 🤝 Contributing

Open a PR if you want to improve the message quality, UI, or add optional features — but the core idea stays simple.

---
