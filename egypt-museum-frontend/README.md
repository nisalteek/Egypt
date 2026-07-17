# 𓂀 Digital Museum of Egypt — Frontend

> Award-winning frontend for the Digital Museum of Egypt — where ancient wisdom meets the technology of year 3000.

![Egypt Museum](https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=80)

---

## 🏺 Features

### Public
- **Home** — Animated hero with 3D pyramid, star field, parallax, AI statistics
- **Artifacts** — Full search, era filters, sort, grid/list view, bookmark & like
- **Artifact Detail** — Full description, tags, media display, view counter
- **Timeline** — Interactive ancient Egypt timeline with clickable event modals
- **Exhibition** — Virtual gallery rooms with fullscreen mode & transitions
- **About Egypt** — Pharaohs, civilizations, historical periods, fast facts
- **Contact** — Feedback form with star rating, FAQ accordion, museum info
- **AI Assistant** — Floating Anubis-Thoth chatbot (powered by your backend)
- **Auth** — Login, Register with validation and JWT cookie auth

### Admin Panel (`/admin`)
- **Dashboard** — Live stats: users, artifacts, announcements, feedback
- **Users** — View all users, suspend/activate, toggle admin role
- **Artifacts** — Full CRUD with image URL, era, year, tags, publish toggle
- **Announcements** — Full CRUD with priority, category, date, publish toggle
- **Feedback** — View, approve, flag, delete visitor reviews
- **Settings** — Museum info, social media links

---

## 🛠️ Tech Stack

| Layer | Library |
|-------|---------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Routing | React Router v6 |
| API | Axios + React Query |
| Forms | React Hook Form + Zod |
| State | Zustand (persisted) |
| Icons | Lucide React |
| Toasts | React Hot Toast |
| Fonts | Cinzel, Cinzel Decorative, Inter (Google Fonts) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- The backend running at `http://localhost:5000`

### 1. Install dependencies

```bash
cd egypt-museum-frontend
npm install
```

### 2. Set environment variables

```bash
cp .env.example .env
# Edit .env and set VITE_API_URL to your backend URL
```

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 🗂️ Folder Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI: Badge, Pagination, LoadingScreen, etc.
│   ├── layout/       # Navbar, Footer, MainLayout, AdminLayout, ProtectedRoute
│   └── sections/     # HeroSection, FeaturedArtifacts, AIAssistant, etc.
├── pages/
│   ├── admin/        # AdminDashboard, AdminUsers, AdminArtifacts, etc.
│   ├── HomePage.jsx
│   ├── ArtifactsPage.jsx
│   ├── ArtifactDetailPage.jsx
│   ├── TimelinePage.jsx
│   ├── ExhibitionPage.jsx
│   ├── AboutPage.jsx
│   ├── ContactPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   └── ProfilePage.jsx
├── services/
│   └── api.js        # All Axios service calls (auth, artifacts, announcements, feedback, AI)
├── store/
│   ├── authStore.js  # Zustand auth state (persisted)
│   └── uiStore.js    # Zustand UI state (mobile menu, AI chat, bookmarks, likes)
├── hooks/
│   └── useAuth.js
├── constants/
│   └── index.js      # Static data: timeline, exhibitions, testimonials, stats
└── index.css         # Global styles + Tailwind layers
```

---

## 🔌 API Endpoints Connected

| Endpoint | Description |
|----------|-------------|
| `POST /api/auth/register` | User registration |
| `POST /api/auth/login` | Login (sets HttpOnly cookie) |
| `POST /api/auth/logout` | Logout |
| `GET /api/auth/me` | Get current user |
| `PUT /api/auth/me` | Update profile |
| `PUT /api/auth/change-password` | Change password |
| `GET /api/auth/users` | Admin: list all users |
| `PATCH /api/auth/users/:id` | Admin: suspend/promote user |
| `GET /api/artifacts` | List artifacts (search, filter, paginate) |
| `GET /api/artifacts/:id` | Single artifact |
| `GET /api/artifacts/eras` | All unique eras |
| `GET /api/artifacts/admin/all` | Admin: all artifacts |
| `POST /api/artifacts` | Admin: create artifact |
| `PUT /api/artifacts/:id` | Admin: update artifact |
| `DELETE /api/artifacts/:id` | Admin: delete artifact |
| `GET /api/announcements` | Public announcements |
| `GET /api/announcements/admin/all` | Admin: all announcements |
| `POST/PUT/DELETE /api/announcements` | Admin CRUD |
| `GET /api/feedback` | Approved feedback |
| `POST /api/feedback` | Submit feedback |
| `GET /api/feedback/admin/all` | Admin: all feedback |
| `PATCH /api/feedback/:id/moderate` | Admin: approve/flag |
| `POST /api/ai/chat` | AI assistant (Anubis-Thoth) |

---

## 🌐 Deployment

### Netlify
```bash
npm run build
# Drag & drop the `dist/` folder into Netlify
# Set environment variable VITE_API_URL in Netlify dashboard
```

Add `_redirects` file in `public/`:
```
/*  /index.html  200
```

### Vercel
```bash
npm run build
# Push to GitHub and connect to Vercel
# Set VITE_API_URL in Vercel environment settings
```

### Render
Use Render Static Site with:
- Build command: `npm run build`
- Publish directory: `dist`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Gold | `#D4AF37` |
| Teal Accent | `#2ADFCC` |
| Background | `#0A0A0F` |
| Navy | `#0D1B3E` |
| Display Font | Cinzel Decorative |
| Heading Font | Cinzel |
| Body Font | Inter |

---

## 👑 Credits

Built for the International ICT Competition — Digital Museum of Egypt Project.
