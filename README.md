# QR Landing Counter Page

A production-ready React landing page designed to track QR code scans.

## Features

1.  **Split UI:** Large Recipe CTA on left, LINE Contact list on right.
2.  **Visit Tracking:** Automatically logs timestamp, device type, and UUID on page load.
3.  **API:** Serverless function (`api/logVisit.ts`) handles logging.
4.  **Storage:** Uses Vercel KV (Redis) for persistence, falls back to memory if not configured.

## How to Deploy to Vercel

### 1. Prerequisites
You need a [Vercel account](https://vercel.com) and the [Vercel CLI](https://vercel.com/docs/cli) (optional, can also drag-and-drop or use Git).

### 2. Setup Database (Recommended)
For the counter to persist across deployments, you should use Vercel KV.
1.  Go to your Vercel Dashboard.
2.  Navigate to the "Storage" tab.
3.  Create a new **KV** database (Redis).
4.  Link it to your project project.
5.  This will automatically inject `KV_REST_API_URL` and `KV_REST_API_TOKEN` into your environment variables.

### 3. Deploy
**Option A: Git Integration (Recommended)**
1.  Push this code to a GitHub repository.
2.  Import the repository in Vercel.
3.  Vercel automatically detects Create React App / Vite settings.
    *   *Note:* Ensure the Build Command is set to `npm run build` (or your bundler's command).
    *   Since this is a generated structure, you might need a `package.json`. See below.

**Option B: Vercel CLI**
Run `vercel` in the root directory.

## Dependencies needed (`package.json`)

If you are setting this up locally, ensure you install:
```bash
npm install react react-dom lucide-react @vercel/kv @vercel/node
npm install -D tailwindcss typescript @types/react @types/react-dom
```

## Folder Structure Logic
*   `/api`: Vercel treats files here as Serverless Functions automatically.
*   `/src`: (Conceptual) The React components `App.tsx`, `index.tsx`.
*   `public`: `index.html` serves as the entry.

## Environment Variables
*   `KV_REST_API_URL`: (Auto-set by Vercel Storage)
*   `KV_REST_API_TOKEN`: (Auto-set by Vercel Storage)
