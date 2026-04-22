# ⚖ LexManager — Legal Case Management System

Full-stack web app built from the PRD. React frontend + Node.js/Express backend + PostgreSQL.  
AI chatbot powered by **Groq (free)** using **Llama 3.3 70B**.

---

## Tech Stack

| Layer     | Technology                            |
|-----------|---------------------------------------|
| Frontend  | React 18, Vite, React Router v6       |
| Backend   | Node.js, Express, JWT, bcryptjs       |
| Database  | PostgreSQL                            |
| AI        | Groq API — Llama 3.3 70B (free tier)  |
| Deploy    | Vercel (frontend + backend)           |

---

## Project Structure

```
lexmanager/
├── frontend/
│   ├── src/
│   │   ├── components/     # AuthContext, Sidebar, UI
│   │   ├── pages/          # Dashboard, Cases, Chatbot, Upload…
│   │   └── styles/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/         # auth.js, cases.js, chat.js
│   │   └── index.js
│   ├── schema.sql          # PostgreSQL schema
│   └── .env.example
├── vercel.json
└── README.md
```

---

## Quick Start (Local)

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/lexmanager.git
cd lexmanager

# Install frontend
cd frontend && npm install && cd ..

# Install backend
cd backend && npm install && cd ..
```

### 2. Set up PostgreSQL

```bash
# Create database
psql -U postgres -c "CREATE DATABASE lexmanager;"

# Run schema
psql -U postgres -d lexmanager -f backend/schema.sql
```

### 3. Configure backend environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your values:
#   DATABASE_URL=postgresql://postgres:password@localhost:5432/lexmanager
#   JWT_SECRET=your_long_random_secret
#   GROQ_API_KEY=gsk_xxxx  ← get free at console.groq.com
```

### 4. Run dev servers

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open http://localhost:5173

---

## Get a Free Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up (no credit card needed)
3. Click **API Keys → Create API Key**
4. Copy the key (starts with `gsk_`)
5. Add to `backend/.env` as `GROQ_API_KEY=gsk_...`

**Free tier:** 30 requests/min, 14,400 requests/day — plenty for development and small-scale production.

---

## Deploy to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual deployment

```bash
# Install Vercel CLI
npm i -g vercel

# From project root
vercel

# Follow prompts, then set environment variables:
vercel env add DATABASE_URL
vercel env add JWT_SECRET
vercel env add GROQ_API_KEY

# Deploy to production
vercel --prod
```

### Environment variables to set in Vercel dashboard

| Variable       | Value                                        |
|----------------|----------------------------------------------|
| DATABASE_URL   | Your PostgreSQL connection string (e.g. Neon)|
| JWT_SECRET     | A long random string                         |
| GROQ_API_KEY   | Your Groq API key (gsk_...)                  |
| FRONTEND_URL   | https://your-app.vercel.app                  |

**Recommended free PostgreSQL:** [Neon](https://neon.tech) — free serverless Postgres, works perfectly with Vercel.

---

## Deploy to GitHub Pages (Frontend only)

If you only need the frontend with in-browser Groq calls:

```bash
cd frontend
npm run build

# Install gh-pages
npm i -D gh-pages

# Add to frontend/package.json scripts:
# "deploy": "gh-pages -d dist"

npm run deploy
```

Then in GitHub repo → Settings → Pages → Source: `gh-pages` branch.

---

## Demo Accounts

| Role   | Email              | Password |
|--------|--------------------|----------|
| User   | user@demo.com      | demo123  |
| Lawyer | lawyer@demo.com    | demo123  |
| Admin  | admin@demo.com     | demo123  |

---

## API Endpoints

| Method | Endpoint              | Description           | Auth |
|--------|-----------------------|-----------------------|------|
| POST   | /api/auth/signup      | Register user         | No   |
| POST   | /api/auth/login       | Login, get JWT        | No   |
| GET    | /api/cases            | List cases            | JWT  |
| GET    | /api/cases/:id        | Get case details      | JWT  |
| POST   | /api/cases            | Create case + upload  | JWT  |
| PATCH  | /api/cases/:id/status | Update case status    | JWT (lawyer/admin) |
| POST   | /api/chat             | AI legal assistant    | JWT  |

---

## Features

- **Auth** — JWT-based login/signup with role-based access (User, Lawyer, Admin)
- **Dashboard** — Stats, recent cases, upcoming hearings
- **Case Management** — Create, view, track cases with status, sections, hearing dates
- **Document Upload** — Drag-and-drop PDF/image upload (multer)
- **AI Chatbot** — Llama 3.3 70B via Groq (free), Indian law expertise, confidence scores
- **Notifications** — Hearing reminders and case updates
- **Admin Panel** — User management (admin only)

---

## Future Enhancements (from PRD)

- OCR for document text extraction (Tesseract.js)
- NLP auto-detection of legal sections from uploaded files
- Email/SMS hearing reminders (Nodemailer + Twilio)
- Government database integration
- Mobile app (React Native)
- Multilingual chatbot support
