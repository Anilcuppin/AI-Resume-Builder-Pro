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


## 📁 Project Structure

```
ai-resume-builder/
├── client/          ← Next.js frontend
├── server/          ← Express.js backend
├── SETUP.md         ← Detailed setup guide
└── README.md
```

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

## 👤 Author

**Anil c Uppin** — M.Tech | Full Stack + AI Developer

---

## 📝 License

MIT License
