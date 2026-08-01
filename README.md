# 𓂀 Digital Museum of Egypt

> *"Where five thousand years of human civilization meet the technology of tomorrow."*

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)](https://mongodb.com)
[![License](https://img.shields.io/badge/License-MIT-gold?style=flat-square)](LICENSE)

---

## 🌐 Live Demo

| Environment | URL |
|-------------|-----|
| **Frontend (Netlify)** | [https://egyptmuseum.netlify.app](https://egyptmuseum.netlify.app) |
| **Backend API (Render)** | [https://egypt-museum.onrender.com](https://egypt-museum.onrender.com) |
| **API Health Check** | [https://egypt-museum.onrender.com/api/health](https://egypt-museum.onrender.com/api/health) |
| **Admin Panel** | [https://egyptmuseum.netlify.app/admin](https://egyptmuseum.netlify.app/admin) |

**Demo credentials (after seeding):**
- Email: `admin@egypt.com`
- Password: `12345678`

---

## What is this?

The **Digital Museum of Egypt** is a full-stack web application built for an international ICT competition. It reimagines what a museum website can be — not a simple gallery page, but a living, breathing digital experience that makes ancient Egyptian history feel alive in the year 3000.

The project blends the timeless aesthetic of ancient Egypt (gold, dark stone, hieroglyphs) with a futuristic AI-powered interface. Visitors can explore over 50,000 artifacts, walk through virtual exhibition galleries, navigate an interactive 5,000-year timeline, and have real conversations with **Anubis-Thoth** — an AI guide powered by Claude, the world's most capable AI assistant.

This wasn't built to look like a museum website. It was built to *feel* like entering one.

---

## Screenshots
Home Page → Animated pyramid hero, star field, parallax
Artifacts Page → Search, filter by era, grid/list view
Timeline Page → Interactive 5,000-year Egyptian timeline
Exhibition Page → Virtual gallery rooms with fullscreen mode
AI Assistant → Floating Anubis-Thoth chatbot
Admin Dashboard → Live stats, user management, artifact CRUD

text

---

## Features

### For Visitors

**𓂀 Home**
A full-screen hero with an animated SVG pyramid, 120 twinkling stars, and a parallax mouse-tracking effect. Below it: featured artifacts, live museum statistics, curated exhibitions, visitor testimonials, and a newsletter signup — all animated on scroll.

**🏺 Artifact Archive**
Browse the full collection with real-time search, era filtering, sort options (timeline, popularity, newest), and instant toggle between grid and list views. Each card supports bookmarking and liking — stored locally so they persist between visits. Pagination keeps things fast.

**⏳ Interactive Timeline**
A full-page animated timeline spanning from 3100 BCE (Unification of Egypt) to 30 BCE (Roman Conquest). Each event is clickable, opening a modal with deeper historical context. The alternating left/right layout with a glowing center spine looks unlike anything you've seen in a school project.

**🏛 Virtual Exhibition**
Six themed gallery rooms — Hall of Pharaohs, Temple of Ra, Afterlife Chamber, Pyramid Complex, Cleopatra's Court, and the Hieroglyph Gallery. Click any room to enter a fullscreen immersive view with forward/back navigation, mimicking a 360° museum walkthrough.

**𓂀 Anubis-Thoth AI Assistant**
A floating chatbot available on every page. Powered by Claude (claude-sonnet-4-6) through your own backend proxy, so your API key never touches the browser. Anubis-Thoth answers questions about pharaohs, hieroglyphics, mummification, architecture — anything about ancient Egypt — in a mystical, poetic voice. Includes quick-suggestion chips for first-time visitors.

**📜 About Egypt**
A deep-dive reference section covering all historical periods (Predynastic through Ptolemaic), profiles of six legendary pharaohs (Ramesses II, Tutankhamun, Cleopatra VII, Hatshepsut, Thutmose III, Akhenaten), and a fast-facts statistics bar.

**📬 Contact**
A fully functional feedback form with star rating (hooked into the backend), an FAQ accordion, and museum contact information.

### For Registered Users

- Save favorite artifacts with **Bookmarks** (persisted locally)
- Like artifacts and build a personal history
- Edit your display name, bio, and avatar
- Change your password securely

### For Administrators (`/admin`)

The admin panel is a completely separate interface with a collapsible sidebar, animated navigation, and dark futuristic styling.

| Section | What you can do |
|---------|-----------------|
| **Dashboard** | Live counts of users, artifacts, announcements, and feedback. Two data tables: recent artifacts and recent visitor reviews |
| **Users** | View all registered users with pagination. Suspend/reactivate accounts. Promote users to admin or demote them |
| **Artifacts** | Full CRUD — create, edit, delete artifacts. Fields: title, era, year (BCE/CE), image URLs, media type, description, tags, museum, publish toggle |
| **Announcements** | Manage news, events, ticketing updates. Priority levels (low/medium/high/urgent), categories, publish dates |
| **Feedback** | Review all visitor submissions. Approve (makes them public), flag for review, or delete. Rating stars visible at a glance |
| **Settings** | Museum name, contact info, social media handles |

---

## Tech Stack

### Frontend

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool and dev server |
| Tailwind CSS | 3 | Utility-first styling |
| Framer Motion | 11 | Page transitions and scroll animations |
| React Router | 6 | Client-side routing |
| Axios | 1.7 | HTTP requests |
| TanStack Query | 5 | Server state, caching, background sync |
| React Hook Form | 7 | Form state management |
| Zod | 3 | Schema validation |
| Zustand | 4 | Global state (auth + UI) |
| Lucide React | 0.383 | Icon library |
| React Hot Toast | 2 | Notification toasts |

### Backend

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | 18+ | Runtime |
| Express | 4 | Web framework |
| MongoDB | Atlas | Database |
| Mongoose | 8 | ODM |
| JWT | — | Authentication (HttpOnly cookies) |
| bcryptjs | — | Password hashing |
| Anthropic API | claude-sonnet-4-6 | AI chatbot |
| dotenv | — | Environment variables |
| nodemon | — | Dev auto-restart |

---

## Project Structure
egypt/
├── backend/ # Node.js + Express API
│ ├── controllers/
│ │ ├── authController.js # Register, login, profile, admin user mgmt
│ │ ├── artifactController.js
│ │ ├── announcementController.js
│ │ ├── feedbackController.js
│ │ └── aiController.js # Anthropic proxy (keeps API key server-side)
│ ├── models/
│ │ ├── User.js
│ │ ├── Artifact.js
│ │ ├── Announcement.js
│ │ └── Feedback.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ ├── artifactRoutes.js
│ │ ├── announcementRoutes.js
│ │ ├── feedbackRoutes.js
│ │ └── aiRoutes.js
│ ├── middleware/
│ │ └── authMiddleware.js # JWT verify + admin guard
│ ├── config/
│ │ └── db.js # MongoDB connection
│ ├── seed.js # One-time data seeder (15 artifacts)
│ ├── server.js # Express app entry point
│ └── .env # Your environment variables (never commit this)
│
└── egypt-museum-frontend/ # React + Vite frontend
├── src/
│ ├── components/
│ │ ├── ui/ # Badge, Pagination, LoadingScreen, SkeletonCard, etc.
│ │ ├── layout/ # Navbar, Footer, MainLayout, AdminLayout, ProtectedRoute
│ │ └── sections/ # HeroSection, FeaturedArtifacts, AIAssistant, etc.
│ ├── pages/
│ │ ├── admin/ # Dashboard, Users, Artifacts, Announcements, Feedback, Settings
│ │ ├── HomePage.jsx
│ │ ├── ArtifactsPage.jsx
│ │ ├── ArtifactDetailPage.jsx
│ │ ├── TimelinePage.jsx
│ │ ├── ExhibitionPage.jsx
│ │ ├── AboutPage.jsx
│ │ ├── ContactPage.jsx
│ │ ├── LoginPage.jsx
│ │ ├── RegisterPage.jsx
│ │ └── ProfilePage.jsx
│ ├── services/
│ │ └── api.js # All Axios service calls
│ ├── store/
│ │ ├── authStore.js # Zustand auth (persisted to localStorage)
│ │ └── uiStore.js # Mobile menu, AI chat, bookmarks, likes
│ ├── hooks/
│ │ └── useAuth.js
│ ├── constants/
│ │ └── index.js # Timeline events, exhibitions, testimonials
│ └── index.css # Design system (gold tokens, glass, animations)
├── tailwind.config.js # Custom colors, fonts, animations
├── vite.config.js # Dev proxy + build optimization
├── public/_redirects # Netlify SPA fix
└── .env # VITE_API_URL

text

---

## Getting Started

### What you need installed
- [Node.js 18+](https://nodejs.org) — download the LTS version
- A [MongoDB Atlas](https://mongodb.com/atlas) account (free tier is fine)
- An [Anthropic API key](https://console.anthropic.com) (free to create, needed for AI chat)

---

### Step 1 — Clone the repository

```bash
git clone https://github.com/nisalteek/Egypt.git
cd Egypt
Step 2 — Set up the Backend
bash
cd backend
npm install
Create a file called .env inside the backend/ folder:

env
NODE_ENV=development
PORT=5000

MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/evorax?retryWrites=true&w=majority&appName=Cluster0

JWT_SECRET=pick_any_long_random_string_here_2024
JWT_EXPIRES_IN=7d

CLIENT_ORIGIN=http://localhost:3000

ANTHROPIC_API_KEY=sk-ant-api03-YOUR_KEY_HERE
Getting your Anthropic API key:

Go to console.anthropic.com

Sign up for a free account

Click API Keys in the left sidebar → Create Key

Paste the key into your .env

The AI chatbot will gracefully show an error if the key is missing — everything else works without it.

MongoDB Atlas Network Access:
Go to your Atlas dashboard → Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0). This lets your local machine connect to the cloud database.

Start the backend:

bash
npm run dev
You should see:

text
⚱️  Egypt Museum API running in development mode on port 5000
✅  MongoDB connected: cluster0.xxxxx.mongodb.net
Step 3 — Seed the database
With the backend running, open a second terminal in the backend/ folder:

bash
node seed.js
This inserts 15 real historical artifacts (Tutankhamun's mask, the Rosetta Stone, Nefertiti's bust, the Great Sphinx, and more) with accurate descriptions, dates, and high-quality images.

It also creates an admin account:

Email: admin@egypt.com

Password: 12345678

Step 4 — Set up the Frontend
Open a third terminal:

bash
cd egypt-museum-frontend
npm install
Create a .env file inside egypt-museum-frontend/:

env
VITE_API_URL=http://localhost:5000/api
Start the frontend:

bash
npm run dev
Open http://localhost:3000 — you should see the full museum.

Step 5 — Log in as Admin
Go to http://localhost:3000/login:

Email: admin@egypt.com

Password: 12345678

Your profile menu will show Admin Panel. The full admin dashboard is at http://localhost:3000/admin.

API Reference
Authentication
Method	Endpoint	Access	Description
POST	/api/auth/register	Public	Create a new user account
POST	/api/auth/login	Public	Login and receive HttpOnly JWT cookie
POST	/api/auth/logout	Public	Clear the auth cookie
GET	/api/auth/me	Private	Get the logged-in user's profile
PUT	/api/auth/me	Private	Update name, bio, avatar
PUT	/api/auth/change-password	Private	Change password
GET	/api/auth/users	Admin	List all users (paginated)
PATCH	/api/auth/users/:id	Admin	Suspend, activate, or change role
Artifacts
Method	Endpoint	Access	Description
GET	/api/artifacts	Public	List published artifacts (search, filter, paginate)
GET	/api/artifacts/eras	Public	All distinct era values (for filter dropdown)
GET	/api/artifacts/:id	Public	Single artifact (increments view count)
GET	/api/artifacts/admin/all	Admin	All artifacts including unpublished drafts
POST	/api/artifacts	Admin	Create a new artifact
PUT	/api/artifacts/:id	Admin	Update artifact fields
DELETE	/api/artifacts/:id	Admin	Permanently delete an artifact
Announcements
Method	Endpoint	Access	Description
GET	/api/announcements	Public	Published announcements
GET	/api/announcements/:id	Public	Single announcement
GET	/api/announcements/admin/all	Admin	All announcements including drafts
POST	/api/announcements	Admin	Create announcement
PUT	/api/announcements/:id	Admin	Update announcement
DELETE	/api/announcements/:id	Admin	Delete announcement
Feedback
Method	Endpoint	Access	Description
GET	/api/feedback	Public	Approved, visible feedback
POST	/api/feedback	Public	Submit new feedback / contact message
GET	/api/feedback/admin/all	Admin	All feedback including unapproved
PATCH	/api/feedback/:id/moderate	Admin	Approve or flag a submission
DELETE	/api/feedback/:id	Admin	Delete feedback
AI Assistant
Method	Endpoint	Access	Description
POST	/api/ai/chat	Public	Send message to Anubis-Thoth (proxied to Anthropic)
GET	/api/ai/status	Public	Check if AI is configured and online
Design System
The entire UI is built on a custom design system defined in tailwind.config.js and src/index.css.

Colors
Token	Hex	Usage
gold-500	#D4AF37	Primary brand, headings, borders
gold-400	#F5D060	Hover states, highlights
teal-400	#2ADFCC	AI assistant, secondary accents
egypt-dark	#0A0A0F	Main background
egypt-navy	#0D1B3E	Card backgrounds, panels
Typography
Font	Style	Used for
Cinzel Decorative	Display	Main headings, logo, hero
Cinzel	Serif	Navigation, labels, badges
Inter	Sans-serif	Body text, descriptions
Key CSS Utilities
css
.glass          /* Frosted glass card effect */
.glass-dark     /* Darker frosted glass for modals/navbar */
.gold-text      /* Gradient gold text */
.btn-gold       /* Primary gold button */
.btn-outline-gold /* Outlined gold button */
.input-egypt    /* Dark themed form input */
.card-egypt     /* Standard artifact card */
.skeleton       /* Loading skeleton shimmer */
Custom Animations
All animations are defined in tailwind.config.js and pure CSS keyframes:

float — gentle up/down floating (used on hieroglyph symbols)

shimmer — skeleton loading sweep

pulse-gold — gold glow pulse

star-twinkle — star field twinkle

glow-pulse — button/element glow breathing

Deployment
Deploy Backend to Render
Push your code to GitHub

Go to render.com → New Web Service

Connect your GitHub repository

Set:

Root Directory: backend

Build Command: npm install

Start Command: node server.js

Under Environment Variables, add all your .env variables

Change CLIENT_ORIGIN to your Netlify frontend URL

Deploy — your backend will be available at: https://egypt-museum.onrender.com

Deploy Frontend to Netlify
Go to netlify.com → Add new site → Import from Git

Connect your GitHub repository

Set:

Base directory: egypt-museum-frontend

Build command: npm run build

Publish directory: dist

Under Environment Variables, add:

text
VITE_API_URL=https://egypt-museum.onrender.com/api
Deploy — your frontend will be available at: https://egyptmuseum.netlify.app

The public/_redirects file handles SPA routing automatically.

Deploy Frontend to Vercel
Go to vercel.com → Add New Project

Import your repository, set root to egypt-museum-frontend

Add environment variable VITE_API_URL

Deploy

Environment Variables Reference
Backend (backend/.env)
Variable	Required	Description
NODE_ENV	Yes	development or production
PORT	Yes	Server port — use 5000 locally
MONGO_URI	Yes	Your MongoDB Atlas connection string
JWT_SECRET	Yes	Any long random string for signing tokens
JWT_EXPIRES_IN	No	Token lifetime — default 7d
CLIENT_ORIGIN	Yes	Frontend URL for CORS (e.g. https://egyptmuseum.netlify.app)
ANTHROPIC_API_KEY	No	From console.anthropic.com — enables AI chatbot
Frontend (egypt-museum-frontend/.env)
Variable	Required	Description
VITE_API_URL	Yes	Your backend API base URL (e.g. https://egypt-museum.onrender.com/api)
How Images Work
The backend stores image URLs, not uploaded files. This means you can use any publicly hosted image.

Recommended image services:

Service	Best for	How to get a URL
Cloudinary	Production use	Upload → copy the delivery URL
Imgur	Quick testing	Upload → right-click image → copy image address
ImgBB	Free hosting	Upload → copy "Direct link"
Unsplash	Placeholder images	Right-click any photo → copy image address
From the Admin Panel:
Go to /admin/artifacts → edit any artifact → paste a new URL into Media URL → save. Changes appear instantly.

Adding Artifacts from Admin Panel
Log in with your admin account

Go to /admin/artifacts

Click Add Artifact

Fill in the form:

Title — Name of the artifact (e.g. Golden Scarab of Ramesses II)

Era — Historical period (e.g. New Kingdom)

Year — Negative numbers = BCE (e.g. -1279 = 1279 BCE)

Media URL — Full image URL (paste from Cloudinary/Imgur/etc.)

Thumbnail URL — Smaller version for cards (can be same URL)

Description — Detailed historical description

Tags — Comma separated (e.g. gold, scarab, ramesses, amulet)

Published — Tick this to make it visible to the public

Click Save Artifact

Running the Seed Script
The seed script creates 15 real historical artifacts with accurate descriptions and images, plus one admin account.

bash
# Make sure your backend .env is set up, then:
cd backend
node seed.js
Admin account created by seed:

Email: admin@egypt.com

Password: 12345678

The script checks if artifacts already exist and won't duplicate them if you run it twice.

Common Issues & Fixes
Backend crashes with "uri parameter must be a string"
Your .env file is missing or has the wrong variable name. Make sure it's called MONGO_URI (not MONGODB_URI) and is saved inside the backend/ folder.

MongoDB connection refused
Go to MongoDB Atlas → Network Access → add 0.0.0.0/0 to allow connections from anywhere.

Frontend shows blank page / 404 on refresh
Make sure public/_redirects exists in your frontend with /* /index.html 200.

AI chatbot says "configuration error"
Your ANTHROPIC_API_KEY is missing or invalid in your backend .env. Everything else works without it.

CORS errors in browser console
Make sure CLIENT_ORIGIN in your backend .env exactly matches your frontend URL including the port (e.g. http://localhost:3000 for local development or https://egyptmuseum.netlify.app for production, no trailing slash).

"Cannot find module" errors on npm run dev
Run npm install again. Node modules were not installed.

Acknowledgements
This project was built with deep respect for the real history, art, and culture of ancient Egypt. The artifact descriptions draw from scholarship at the Egyptian Museum in Cairo, the British Museum, the Metropolitan Museum of Art, and the Louvre.

Historical images are sourced from Unsplash (free for use under the Unsplash License). Production deployments should replace these with images from licensed or original sources.

The AI assistant (Anubis-Thoth) is powered by Anthropic's Claude — the same AI that helped build this project.

License
MIT License — free to use, modify, and build upon for educational and competition purposes.

<div align="center">
𓂀 𓆣 𓋴 𓏏 𓇋 𓆑 𓂀

Built with passion for an international ICT competition.

May Thoth, god of wisdom and writing, guide your journey through these ancient sands.

</div> ```
