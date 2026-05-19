# 🎯 Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the **MERN stack** + TypeScript, featuring JWT auth, RBAC, advanced filtering, CSV export, pagination, and dark mode.

---

## 🚀 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, TypeScript, TailwindCSS, Zustand, React Router v6 |
| Backend | Node.js, Express, TypeScript, Mongoose |
| Database | MongoDB |
| Auth | JWT + bcryptjs |
| DevOps | Docker + Docker Compose |

---

## ✨ Features

- 🔐 **JWT Authentication** — Register, Login, Protected routes, Auth middleware
- 👥 **Role-Based Access Control** — Admin (full access) vs Sales (own leads only)
- 📋 **Lead CRUD** — Create, Read, Update, Delete leads
- 🔍 **Advanced Filtering** — Filter by Status, Source, search by Name/Email, Sort; all combinable
- ⚡ **Debounced Search** — 450ms debounce on search input
- 📄 **Backend Pagination** — 10 records/page with full metadata
- 📤 **CSV Export** — Export filtered leads to CSV
- 🌙 **Dark Mode** — System preference + manual toggle (persisted)
- 📊 **Stats Dashboard** — Real-time counts by status/source
- 🐳 **Docker Setup** — Full docker-compose for one-command start

---

## 🗂️ Project Structure

```
smart-leads-dashboard/
├── backend/
│   ├── src/
│   │   ├── config/       # DB connection
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # Auth, validation, error handling
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # Express routers
│   │   ├── types/        # TypeScript interfaces
│   │   ├── utils/        # Helpers (response, csvExport)
│   │   ├── validators/   # express-validator rules
│   │   └── index.ts      # App entry point
│   ├── Dockerfile
│   ├── tsconfig.json
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/          # Axios client + API modules
│   │   ├── components/
│   │   │   ├── auth/     # ProtectedRoute
│   │   │   ├── layout/   # Navbar, DashboardLayout
│   │   │   ├── leads/    # Table, Form, Filters, Modals, Stats
│   │   │   └── ui/       # Badge, Modal, Pagination, EmptyState, Spinner
│   │   ├── hooks/        # useDebounce, useTheme
│   │   ├── pages/        # LoginPage, RegisterPage, DashboardPage
│   │   ├── store/        # Zustand stores (auth, leads)
│   │   ├── types/        # TypeScript types
│   │   └── utils/        # Constants, helpers
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── docker-compose.yml
```

---

## ⚙️ Local Setup (Without Docker)

### Prerequisites
- Node.js 18+
- MongoDB running locally

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env — set MONGODB_URI, JWT_SECRET
npm install
npm run dev
# API at http://localhost:5000
```

### Frontend

```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
# App at http://localhost:5173
```

---

## 🐳 Docker Setup (Recommended)

```bash
# From project root
docker-compose up --build
```

- Frontend → http://localhost
- Backend API → http://localhost:5000
- MongoDB → localhost:27017

---

## 📡 API Documentation

### Auth

| Method | Endpoint | Body | Auth |
|--------|----------|------|------|
| POST | `/api/auth/register` | `{name, email, password, role?}` | ❌ |
| POST | `/api/auth/login` | `{email, password}` | ❌ |
| GET | `/api/auth/me` | — | ✅ |

### Leads

| Method | Endpoint | Query Params | Auth |
|--------|----------|--------------|------|
| GET | `/api/leads` | `page, limit, status, source, search, sort` | ✅ |
| GET | `/api/leads/stats` | — | ✅ |
| GET | `/api/leads/export` | `status, source, search, sort` | ✅ |
| GET | `/api/leads/:id` | — | ✅ |
| POST | `/api/leads` | `{name, email, status?, source, notes?}` | ✅ |
| PUT | `/api/leads/:id` | any lead field | ✅ |
| DELETE | `/api/leads/:id` | — | ✅ Admin/Owner |

### Response Format

```json
{
  "success": true,
  "message": "Leads fetched successfully",
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalRecords": 47,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## 🔐 RBAC

| Feature | Admin | Sales |
|---------|-------|-------|
| View all leads | ✅ | ❌ (own only) |
| Create lead | ✅ | ✅ |
| Edit lead | ✅ | ✅ (own only) |
| Delete lead | ✅ | ✅ (own only) |
| View stats | ✅ | ✅ (filtered) |
| Export CSV | ✅ | ✅ (filtered) |

---

## 🌱 Lead Schema

```typescript
{
  name: string;          // required, 2-100 chars
  email: string;         // required, valid email
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Instagram' | 'Referral';
  notes?: string;        // optional, max 500 chars
  createdBy: ObjectId;   // ref: User
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 📄 License

MIT — Built for ServiceHive MERN Internship Assignment.
