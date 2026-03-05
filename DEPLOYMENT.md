# 🚀 Deploying to Vercel

This project is now configured for a seamless Vercel deployment.

## 1. Prerequisites
- A [Vercel](https://vercel.com) account.
- Your code pushed to a GitHub/GitLab/Bitbucket repository.

## 2. Vercel Project Configuration
When importing your project into Vercel, use the following settings:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 3. Environment Variables
You **must** add the following environment variables in the Vercel Dashboard (Settings > Environment Variables):

| Variable | Description |
|----------|-------------|
| `GOOGLE_SHEET_ID` | The ID of your Google Sheet. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Your Google Service Account email. |
| `GOOGLE_PRIVATE_KEY` | The full private key (including headers). |
| `GOOGLE_SHEET_RANGE` | Optional. Defaults to `A:E`. |

> **Note on Private Key**: You can paste the key exactly as it appears in your JSON file (with `\n` or as a block). The app includes a "Key Repair" system to handle formatting automatically.

## 4. How it Works
- **Frontend**: Built by Vite and served as static files by Vercel.
- **Backend**: The Express server is automatically converted into a **Vercel Serverless Function** via the `api/index.ts` entry point.
- **Routing**: `vercel.json` handles routing all `/api/*` requests to the backend and all other requests to the frontend (SPA routing).

## 5. Local Testing
You can still test locally using:
```bash
npm run dev
```
This will start the Express server with Vite middleware.
