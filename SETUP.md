# AI Resume Builder Pro — Setup Guide

## ✅ Project Status
All pages are running at http://localhost:3000 with no errors.

## 🔑 Step 1: MongoDB Atlas (FREE — Required to use the app)

1. Go to https://cloud.mongodb.com
2. Click **"Try Free"** → Create account
3. Create a **free M0 cluster** (choose any region)
4. Click **"Connect"** → **"Connect your application"**
5. Copy the connection string: `mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/...`
6. Open `server/.env` and replace `MONGODB_URI` with your string

```
MONGODB_URI=mongodb+srv://anil:yourpass@cluster0.abc123.mongodb.net/ai-resume-builder?retryWrites=true&w=majority
```

---

## 🤖 Step 2: Gemini AI API Key (FREE — Required for AI features)

1. Go to https://aistudio.google.com/app/apikey
2. Click **"Create API Key"**
3. Copy the key
4. Open `server/.env` and replace `GEMINI_API_KEY`:

```
GEMINI_API_KEY=AIzaSyC_your_actual_key_here
```

> **Note:** The app still works WITHOUT this key — AI features use smart mock responses as fallback.

---

## 🚀 Step 3: Start the Backend

```bash
cd server
node server.js
```

Expected output:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
🤖 Gemini AI: ENABLED  ← (or MOCK MODE if no key)
```

---

## 🖥️ Step 4: Start the Frontend (already running)

```bash
cd client
npm run dev
```

Open http://localhost:3000

---

## 📁 Project Structure

```
ai-resume-builder/
├── client/                    ← Next.js 14 Frontend
│   └── src/
│       ├── app/
│       │   ├── page.tsx        ← Landing page
│       │   ├── login/          ← Login
│       │   ├── register/       ← Register
│       │   ├── dashboard/      ← Resume management
│       │   ├── editor/[id]/    ← Resume editor
│       │   ├── export/[id]/    ← PDF export
│       │   ├── templates/      ← Template gallery
│       │   └── r/[token]/      ← Public share link
│       ├── components/
│       │   ├── editor/         ← Form components + AI panel
│       │   └── preview/        ← 4 resume templates
│       └── lib/
│           ├── api.ts          ← Axios API client
│           ├── store.ts        ← Zustand state
│           └── utils.ts        ← Helper functions
│
└── server/                    ← Express.js Backend
    ├── models/User.js
    ├── models/Resume.js
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── resume.controller.js
    │   └── ai.controller.js
    ├── routes/
    ├── middleware/auth.js
    └── server.js
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/resumes | List all resumes |
| POST | /api/resumes | Create resume |
| PUT | /api/resumes/:id | Update resume |
| DELETE | /api/resumes/:id | Delete resume |
| POST | /api/ai/generate-summary | AI resume summary |
| POST | /api/ai/generate-bullets | AI experience bullets |
| POST | /api/ai/match-job-description | ATS score + gap analysis |
| POST | /api/ai/generate-cover-letter | Cover letter |
| GET | /api/resumes/public/:token | Public resume view |

---

## 🌐 Deployment

### Frontend → Vercel
```bash
cd client
npm run build
# Push to GitHub → connect to Vercel
# Add env: NEXT_PUBLIC_API_URL=https://your-backend.render.com/api
```

### Backend → Render
1. Push `server/` to GitHub
2. Create new Web Service on render.com
3. Add environment variables from `.env`
4. Set start command: `node server.js`
