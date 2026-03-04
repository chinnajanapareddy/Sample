# EduBot AI (Full-Stack AI-Powered Academic Intelligence Platform)

EduBot AI is a production-structured final-year engineering project with:
- **React + Tailwind dashboard frontend**
- **Node/Express REST backend**
- **Python FastAPI AI service**
- **MongoDB primary data layer**
- Optional integration points for **Firebase** realtime/storage.

## 1) Project Structure

```txt
.
├── frontend/              # React + Vite + Tailwind SaaS dashboard
├── backend/               # Express REST API + JWT + RBAC
├── ai_service/            # FastAPI AI endpoints (analysis/chat/ocr/qr)
├── docs/                  # Deployment and security docs
└── .env.example
```

## 2) Core Features Included

### Authentication
- JWT token auth with bcrypt password hashing.
- Role-aware login flow for Student / Faculty / Admin.

### Student Module
- Marks for 6 subjects with chart visualization.
- Attendance warning (<75%) and weak subject detection (<35).
- AI-generated study strategy and roadmap.

### Faculty Module
- Search/filter student list by roll number + attendance/marks/fail-status API support.
- Bulk upload via CSV endpoint.
- PDF export endpoint.
- CRUD-ready upsert + delete endpoints.

### Admin Module
- Faculty account management endpoints.
- Dashboard analytics:
  - Pass percentage
  - Subject-wise failures
  - Attendance average

### AI Service
- Performance analyzer API (`/analyze`)
- NLP-like chatbot (`/chat`)
- OCR endpoint with Tesseract (`/ocr`)
- QR login token endpoint (`/qr/{roll_number}`)

### Advanced UX
- Responsive glassmorphism dashboard
- Dark/light theme toggle
- Toast notifications
- Protected role-based routes
- Loading skeleton states
- PWA manifest + service worker scaffold

## 3) Setup Guide (Step-by-Step)

## Prerequisites
- Node.js 18+
- Python 3.10+
- MongoDB local/Atlas
- Tesseract installed on host for OCR

## A) Backend
```bash
cd backend
npm install
cp ../.env.example .env
npm run dev
```

### Seed sample data
```bash
node src/seed/seed.js
```

## B) AI Service
```bash
cd ai_service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## C) Frontend
```bash
cd frontend
npm install
cp ../.env.example .env
npm run dev
```

Open: `http://localhost:5173`

## 4) API Contracts

- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/students/me`
- `POST /api/students` (faculty/admin)
- `GET /api/faculty/students`
- `POST /api/faculty/students/bulk-upload`
- `GET /api/faculty/students/export/pdf`
- `GET /api/admin/analytics`
- `POST /api/ai/chat` (proxied to Python)
- `POST /api/ai/ocr` (proxied to Python)

## 5) Security Best Practices

- Use strong `JWT_SECRET` and rotate quarterly.
- Enforce HTTPS/TLS in production.
- Add rate limiting (`express-rate-limit`) and helmet.
- Validate all inputs with `express-validator` and sanitize payloads.
- Store secrets in vault/CI secret store; never commit `.env`.
- Restrict CORS to trusted domain(s).
- Hash all passwords with bcrypt (already implemented).
- Implement audit logs for admin actions.

## 6) Deployment Guide (High Level)

- Frontend: Vercel / Netlify
- Backend: Render / Railway / AWS ECS
- AI Service: Fly.io / Render / GCP Cloud Run
- DB: MongoDB Atlas

Set environment variables per service and connect backend `AI_SERVICE_URL` to your deployed FastAPI URL.

## 7) Firebase (Optional)

Use Firebase for:
- Realtime notifications (attendance alerts)
- File storage (profile photos, docs)
- Push notifications

A `services/firebase.js` module can be added in frontend/backend depending on architecture preference.

## 8) Export Project as a Single File

You can generate a shareable ZIP from the repository root:

```bash
./scripts/package-project.sh
```

This produces `edubot-ai-project.zip` (excluding dependencies and `.git`).
