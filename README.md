
# FileMorph Dev Kit (Local Storage)
This dev kit runs FileMorph locally **without MinIO** — files are stored in `backend/src/uploads/`.

## Requirements (Windows)
- Node.js 20.x
- npm
- Git (optional)

## Quick start (Windows)
1. Unzip and open two terminals.
2. Backend:
   ```powershell
   cd filemorph-dev-kit-local/backend
   npm install
   npm run start
   ```
   Backend listens on http://localhost:5000
3. Frontend:
   ```powershell
   cd filemorph-dev-kit-local/frontend
   npm install
   npm run dev
   ```
   Frontend on http://localhost:3000
4. Upload a file from the web UI. Converted file will be created in `backend/src/uploads/` with `.converted` suffix.

## Notes
- Google Analytics is disabled by default. Add your GA4 ID to `.env` if needed.
- The worker simulates conversion by copying the uploaded file to a new filename with `.converted` suffix.
