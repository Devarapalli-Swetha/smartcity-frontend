# SmartCity — Urban Intelligence Platform
> React + Vite Frontend | Review-1 Submission

## 🚀 Quick Start (Local Development)

```bash
# 1. Navigate to project
cd smartcity-vite

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```
App runs at: **http://localhost:5175**

---

## 🔑 Demo Login Credentials

| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@smartcity.in       | admin123  |
| User  | user@smartcity.in        | user123   |

---

## 📁 Project Structure

```
smartcity-vite/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              ← Entry point
    ├── App.jsx               ← Routing + Auth
    ├── index.css             ← Global styles
    ├── context/
    │   └── AppContext.jsx    ← Global state (React Context)
    ├── components/
    │   ├── Sidebar.jsx       ← Collapsible sidebar
    │   └── UI.jsx            ← Reusable UI components
    └── pages/
        ├── LandingPage.jsx   ← Public home page
        ├── LoginPage.jsx     ← Authentication
        ├── AdminDashboard.jsx ← Admin portal (6 sections)
        └── UserDashboard.jsx  ← Citizen portal (7 sections)
```

---

## 🌐 Deploy to Vercel (Free - Recommended)

```bash
# Option 1: Via Vercel CLI
npm install -g vercel
vercel

# Option 2: Via GitHub
# 1. Push to GitHub repo
# 2. Go to https://vercel.com → New Project
# 3. Import your repo
# 4. Framework: Vite (auto-detected)
# 5. Click Deploy ✅
```

## 🌐 Deploy to Netlify

```bash
# Build the project
npm run build

# Option 1: Drag and drop /dist folder at netlify.com
# Option 2: Connect GitHub at netlify.com → New site
```

**Important for Netlify:** Create `public/_redirects` file with:
```
/*  /index.html  200
```

---

## ✅ Features Implemented

### Admin Portal
- 📊 **Overview** — Stats cards, bar charts, pie charts, recent issues table
- 🏙 **City Info** — Editable city details (name, population, mayor, overview, stats)
- ⚙️ **Services** — Edit/toggle all 10 public services, contact management
- 🔧 **Infrastructure** — 9 infrastructure nodes with health scores
- 🚨 **Issue Management** — Filter, search, update status, view details, delete
- 💬 **Feedback** — View all citizen feedback with ratings
- 📈 **Analytics** — Area charts, radar chart, uptime bar chart

### User (Citizen) Portal
- 🏠 **Home** — Alerts, stats, quick action cards, recent issues
- 🔍 **City Services** — Search + category filter across 10 services
- 🗺 **City Info** — Read-only city details and statistics
- 🚨 **Report Issue** — Full form with title, category, priority, location, description
- 📋 **My Issues** — Filter by status, full issue details
- 💬 **Feedback** — Star rating form + community feedback display
- 📞 **Emergency** — 10 emergency contacts with quick-dial cards

---

## 🛠 Tech Stack

- **React 18** with functional components & hooks
- **Vite 5** — lightning-fast dev server & build tool
- **React Router DOM v6** — SPA routing with nested routes
- **Recharts** — Bar, Area, Line, Pie, Radar charts
- **React Context API** — Global state management (no Redux needed)
- **CSS Variables** — Consistent theming throughout

---

*Built for Smart City Application*


