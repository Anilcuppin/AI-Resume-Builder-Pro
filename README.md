# 🚀 AI Resume Builder Pro

> A production-ready, full-stack AI-powered resume builder built with Next.js 14, Express.js, MongoDB, and Google Gemini AI.

![Tech Stack](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Express](https://img.shields.io/badge/Express.js-5-green?style=flat-square&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen?style=flat-square&logo=mongodb)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-blue?style=flat-square&logo=google)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)

---

## ✨ Features

- 🤖 **AI Resume Generation** — Summary, bullet points, skills via Google Gemini
- 📊 **ATS Score Analyzer** — Paste JD and get match %, missing skills, suggestions
- 🎨 **4 Professional Templates** — Modern, ATS, Creative, Corporate
- 👁️ **Real-time Preview** — Live A4 resume preview as you type
- 📄 **PDF Export** — Browser-native PDF with perfect formatting
- 🔗 **Shareable Links** — Public URL for your resume
- 💾 **Version History** — Save and restore resume snapshots
- 🔒 **JWT Authentication** — Secure email/password auth
- 💌 **AI Cover Letter** — Auto-generate personalized cover letters

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS v4, Custom CSS Design System |
| Animations | Framer Motion |
| State | Zustand |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT + bcryptjs |
| AI | Google Gemini 1.5 Flash |
| HTTP | Axios |

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/ai-resume-builder.git
cd ai-resume-builder

# Install client deps
cd client && npm install

# Install server deps
cd ../server && npm install
```

### 2. Configure Environment
```bash
# server/.env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai-resume-builder
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key   # Optional, uses mock if not set
CLIENT_URL=http://localhost:3000

# client/.env.local
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Run
```bash
# Terminal 1 — Backend
cd server && node server.js

# Terminal 2 — Frontend
cd client && npm run dev
```

Open **http://localhost:3000** 🎉

---

## 📁 Project Structure

```
ai-resume-builder/
├── client/          ← Next.js frontend
├── server/          ← Express.js backend
├── SETUP.md         ← Detailed setup guide
└── README.md
```

---

## 🗂️ Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with features |
| `/login` | Sign in |
| `/register` | Create account |
| `/dashboard` | Resume management |
| `/editor/[id]` | Resume editor + AI panel |
| `/templates` | Template gallery |
| `/export/[id]` | PDF export + share |
| `/r/[token]` | Public shareable resume |

---

## 🤖 AI Features

All AI features work with **mock responses** if no Gemini API key is set — perfect for demo/testing.

| Feature | Endpoint |
|---------|---------|
| Resume Summary | `POST /api/ai/generate-summary` |
| Experience Bullets | `POST /api/ai/generate-bullets` |
| ATS Job Match | `POST /api/ai/match-job-description` |
| Cover Letter | `POST /api/ai/generate-cover-letter` |
| Skill Suggestions | `POST /api/ai/suggest-skills` |

---

## 🌐 Deployment

- **Frontend** → [Vercel](https://vercel.com)
- **Backend** → [Render](https://render.com) or [Railway](https://railway.app)
- **Database** → [MongoDB Atlas](https://cloud.mongodb.com) (free tier)
- **AI** → [Google AI Studio](https://aistudio.google.com) (free tier)

---

## 👤 Author

**Anil Uppin** — M.Tech | Full Stack + AI Developer

---

## 📝 License

MIT License
