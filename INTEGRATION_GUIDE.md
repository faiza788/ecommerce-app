# Frontend & Backend Integration Guide

## Overview
The frontend (React + Vite) and backend (Express + Prisma) are now integrated to work together seamlessly.

## Setup & Running

### Development Mode (Separate Servers)

1. **Start the Backend Server:**
```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`

2. **Start the Frontend Dev Server (in another terminal):**
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

During development, the frontend Vite config automatically proxies `/api` requests to the backend at `http://localhost:5000`.

### Production Mode (Single Server)

1. **Build the Frontend:**
```bash
cd frontend
npm run build
```
This creates a `dist/` folder with the optimized frontend build.

2. **Start the Backend:**
```bash
cd backend
npm install
npm start
```
The backend now serves:
- Static frontend files from `frontend/dist/`
- API routes at `/api/*`
- Redirects all non-API routes to `index.html` for React Router (SPA fallback)

## Architecture

### Frontend
- Located in `frontend/` 
- React 19 with Vite bundler
- Redux for state management
- React Router for navigation
- Routes API calls to `/api` endpoints

### Backend
- Located in `backend/`
- Express.js server on port 5000
- Prisma ORM for database management
- API endpoints:
  - `GET /api/health` - Health check
  - `GET/POST /api/products` - Product management
  - `GET/POST /api/users` - User management
  - `GET/POST /api/orders` - Order management

## API Communication

All frontend-to-backend communication uses the `/api` prefix:
```javascript
// In frontend code
fetch('/api/products')  // Automatically goes to backend
fetch('/api/users')
fetch('/api/orders')
```

## Environment Variables

### Backend (.env file)
```
DATABASE_URL=your_database_url
PORT=5000
```

### Frontend
No backend URL needed - it's handled by proxy (dev) or served from same domain (prod)

## Troubleshooting

- **"Cannot GET /api/..." in development:** Ensure backend is running on port 5000
- **404 on frontend routes:** Backend serves `index.html` for SPA routing
- **CORS errors:** CORS is enabled on backend for development
- **Frontend not found:** Run `cd frontend && npm run build` before starting backend in production

## File Structure
```
231614-FSWDLAB11/
├── backend/
│   ├── src/
│   │   ├── server.js (updated with static file serving)
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── ...
│   └── package.json
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js (updated with proxy)
│   └── package.json
└── INTEGRATION_GUIDE.md (this file)
```
