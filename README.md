# 🇩🇪 DeutschMeister — German AI Teacher App

A1 se C2 tak German seekho — Hinglish mein, bilkul free!

---

## 🚀 STEP-BY-STEP SETUP GUIDE

### ✅ STEP 1 — Accounts Banao (Already done!)
- github.com
- vercel.com
- render.com
- groq.com (ya gemini: aistudio.google.com)

---

### ✅ STEP 2 — API Key Lo

**Groq (Recommended):**
1. groq.com → Login → API Keys → Create New Key
2. Key copy karo (gsk_xxxx...)

**Ya Gemini:**
1. aistudio.google.com → Get API Key
2. Key copy karo (AIzaSy_xxxx...)

---

### ✅ STEP 3 — GitHub pe Upload Karo

1. github.com → New Repository → Name: `deutschmeister` → Create
2. Apne PC pe ZIP extract karo
3. VS Code mein `deutschmeister` folder kholo
4. Terminal kholo (Ctrl + `)

```bash
cd deutschmeister
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/AAPKA_USERNAME/deutschmeister.git
git push -u origin main
```

---

### ✅ STEP 4 — Backend Deploy (Render.com) — FREE

1. render.com → New → Web Service
2. Connect GitHub → `deutschmeister` repo select karo
3. Settings:
   - **Name:** deutschmeister-backend
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free
4. **Environment Variables** add karo:
   ```
   GROQ_API_KEY = gsk_aapki_key_yahan
   GEMINI_API_KEY = AIzaSy_aapki_key_yahan (optional)
   ```
5. Deploy! URL milegi: `https://deutschmeister-backend.onrender.com`

---

### ✅ STEP 5 — Frontend Deploy (Vercel) — FREE

1. vercel.com → New Project → Import `deutschmeister` repo
2. Settings:
   - **Root Directory:** `frontend`
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. **Environment Variables** add karo:
   ```
   VITE_BACKEND_URL = https://deutschmeister-backend.onrender.com
   ```
4. Deploy! URL milegi: `https://deutschmeister.vercel.app`

---

### ✅ STEP 6 — Backend mein Frontend URL add karo

1. Render → deutschmeister-backend → Environment
2. Add karo:
   ```
   FRONTEND_URL = https://deutschmeister.vercel.app
   ```
3. Save → Redeploy

---

## 🎉 APP READY!

`https://deutschmeister.vercel.app` kholo aur seekhna shuru karo!

---

## 🔄 APP UPDATE KAISE KAREIN (Future mein)

Koi bhi change karna ho:

```bash
# VS Code terminal mein:
git add .
git commit -m "update description"
git push
```

**That's it!** Vercel aur Render automatically update kar lenge! 🚀

---

## 📱 Phone pe Use Karna

Chrome pe kholo → 3-dot menu → "Add to Home Screen" → Bilkul app jaisa!

---

## 🗂️ Project Structure

```
deutschmeister/
├── backend/
│   ├── routes/ai.js     ← Groq + Gemini API (safe!)
│   ├── server.js        ← Express server
│   ├── .env.example     ← Copy to .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/       ← Learn, Chat, Call, Quiz, Vocab, Progress
    │   ├── components/  ← Reusable UI
    │   ├── store/       ← State management (Zustand)
    │   ├── services/    ← AI + Voice
    │   ├── data/        ← A1-C2 lessons + quiz data
    │   └── App.jsx
    ├── .env.example     ← Copy to .env
    └── package.json
```

---

## 🆓 Cost Breakdown

| Service | Plan | Cost |
|---------|------|------|
| Vercel (Frontend) | Free | ₹0 |
| Render (Backend) | Free | ₹0 |
| Groq API | Free tier | ₹0 |
| GitHub | Free | ₹0 |
| **Total** | | **₹0/month** |

---

## ✨ Features

- 📚 A1 to C2 structured lessons
- 💬 AI Chat with Meister Klaus (Hinglish)
- 📞 Virtual voice call with real-time correction
- 🧠 Level-based quiz
- 📖 Vocabulary with flashcards
- 🔥 Streak & XP system
- 📊 Progress tracking
- 🔊 German TTS (teacher speaks)
- 🎤 Voice input (speak German)
- 📱 Works on mobile browser
