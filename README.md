# React + Tailwind Dashboard with Cloudinary

Implements the internship task requirements: header, navbar, footer, and a dashboard that updates them dynamically, with Cloudinary image upload and optional backend persistence.

## Stack
- Frontend: React (Vite) + Tailwind CSS
- Cloudinary: unsigned upload from the dashboard
- Backend: Node.js + Express + CORS (simple JSON persistence)

## Quick start
1. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. **Environment**
   - Copy `.env.example` to `.env` in both `frontend` and `backend`.
   - Frontend values (required for upload):
     - `VITE_CLOUDINARY_CLOUD_NAME` – your Cloudinary cloud name
     - `VITE_CLOUDINARY_UPLOAD_PRESET` – unsigned upload preset
     - `VITE_API_BASE_URL` – defaults to `http://localhost:4000`
   - Backend value (optional):
     - `PORT` – defaults to `4000`
3. **Run backend**
   ```bash
   cd backend
   npm run dev
   ```
4. **Run frontend** (separate terminal)
   ```bash
   cd frontend
   npm run dev
   ```
5. Open the Vite URL (default `http://localhost:5173`).

## Usage notes
- Header: enter title, select an image, then click "Upload & Bind" to push to Cloudinary and show it live.
- Navbar: three editable labels and URLs (open in a new tab).
- Footer: email, phone, address inputs.
- Save to backend: persists the current state to `backend/data.json` via `/api/components`. Frontend also syncs to `localStorage` to survive refreshes if backend is offline.

## Files to check
- Frontend app: `frontend/src/App.jsx`, `frontend/src/components/*`
- Cloudinary env sample: `frontend/.env.example`
- Backend API: `backend/server.js`
