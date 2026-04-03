# 🎯 Smart CV Builder
### Engineered by Suleiman Nabhan

A production-ready AI-powered CV Builder SaaS with manual admin workflow, 
multi-language support (Arabic, English, Kurdish), and RTL/LTR switching.

---

## 🚀 Quick Start

### 1. Backend (Node.js API)
```bash
cd backend
npm install
npm start
# Runs on http://localhost:5000
```

### 2. Frontend (React)
```bash
cd frontend
npm install
npm start
# Opens http://localhost:3000
```

---

## 🔐 Admin Access
- URL: `http://localhost:3000/admin/login`
- Username: `admin`
- Password: `admin123`

---

## 📋 Full Feature List

### User Flow
1. **Language Selection** — Arabic / English / Kurdish (RTL/LTR auto-switch)
2. **Landing Page** — Hero, step preview, features, how it works
3. **CV Builder** — 8-step conversational form:
   - About You (name, email, field, experience level)
   - Job Target
   - Work Experience
   - Achievement
   - Skills (with tag suggestions)
   - Education
   - Tailoring (general or job-specific)
   - CV Style (Formal / Modern / Creative)
4. **WhatsApp Confirmation** — shown after submission with pre-filled message
5. **User Dashboard** — tracks request status in real time
6. **CV Preview** — formatted CV view with print/download

### Admin Flow
1. Login at `/admin/login`
2. See all requests with stats (Pending / In Review / Generated / Delivered)
3. For each request:
   - **View Details** — expand full form data
   - **View Prompt** — see the full AI prompt in a modal
   - **Copy Prompt** — copies to clipboard + auto-moves to "In Review"
   - **Paste CV** — paste the AI-generated CV text back in
   - **Send to User** — marks as "Delivered" so user can view it
   - **WhatsApp** — quick link to message the user
   - **Preview CV** — view the formatted output
   - **Delete** — remove request

---

## 🤖 Manual AI Workflow (No API Key Needed)

```
1. User submits form
2. Admin opens dashboard → clicks "Copy Prompt"
3. Admin pastes prompt into ChatGPT or Claude
4. AI generates professional CV
5. Admin copies the CV text
6. Admin clicks "Paste CV" → pastes text → saves
7. Admin clicks "Send to User" → status = Delivered
8. User sees CV in their dashboard
```

---

## 🌍 Language Support

| Language | Code | Direction |
|----------|------|-----------|
| English  | `en` | LTR       |
| Arabic   | `ar` | RTL       |
| Kurdish  | `ku` | RTL       |

Language is stored in `localStorage` and auto-loaded on return visits.

---

## 📊 Status Flow

```
PENDING → IN REVIEW → GENERATED → DELIVERED
```

| Status     | Meaning                              |
|------------|--------------------------------------|
| Pending    | User submitted, waiting for admin    |
| In Review  | Admin copied prompt, working on it   |
| Generated  | AI CV pasted in, awaiting delivery   |
| Delivered  | User can view their CV               |

---

## 🏗️ Project Structure

```
smart-cv-builder/
├── backend/
│   ├── server.js          # Express API
│   ├── data/db.json       # File-based storage
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.jsx                        # Router + shell
        ├── index.js                       # React entry
        ├── i18n/
        │   ├── en.js                      # English translations
        │   ├── ar.js                      # Arabic translations
        │   ├── ku.js                      # Kurdish translations
        │   └── index.js                   # Lang context + hook
        ├── components/
        │   ├── layout/
        │   │   └── Navbar.jsx
        │   └── ui/
        │       ├── index.jsx              # Button, Input, Card, Modal, Toast...
        │       └── SubmissionSuccess.jsx  # Post-submit WhatsApp screen
        ├── pages/
        │   ├── LanguageSelectPage.jsx
        │   ├── LandingPage.jsx
        │   ├── BuilderPage.jsx
        │   ├── DashboardPage.jsx
        │   ├── AdminLoginPage.jsx
        │   ├── AdminDashboard.jsx
        │   └── CVPreviewPage.jsx
        ├── utils/
        │   ├── api.js                     # Axios client
        │   └── promptBuilder.js           # AI prompt generator
        └── styles/
            └── global.css
```

---

## ⚙️ WhatsApp Configuration

Edit `frontend/src/components/ui/SubmissionSuccess.jsx`:
```js
const WHATSAPP_NUMBER = '9647501234567'; // Replace with your number
```
Format: country code + number, no `+` or spaces.

---

## 🔧 Production Deployment

### Backend
- Set `PORT` environment variable
- Replace file-based `db.json` with MongoDB/PostgreSQL for scale
- Add HTTPS and proper CORS origin

### Frontend
```bash
cd frontend && npm run build
# Serve /build with nginx or any static host
```

---

## 📄 License
Built by **Suleiman Nabhan** — All rights reserved.
