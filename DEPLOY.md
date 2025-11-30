Frontend deployment checklist

1) Environment variable
- Set `VITE_API_URL` to your deployed backend root (for example: `https://shg-kteh.onrender.com/api`).
- On Vercel/Netlify/Render add this in the project's Environment/Settings.

2) Build settings
- Build command: `npm run build`
- Publish directory: `dist`

3) Tips per host
- Vercel: Link the repository, set `VITE_API_URL` under Project Settings -> Environment Variables. Deploy branch `main`.
- Netlify: Add `VITE_API_URL` under Site settings -> Build & deploy -> Environment. Build command `npm run build`, publish directory `dist`.
- Render (Static Site): Set `VITE_API_URL` under Environment. Build command `npm run build`, publish directory `dist`.

4) Local testing
- Copy `.env.example` to `.env` (already present at repo root), then run:

```powershell
npm install
npm run dev
```

5) Verify
- After deployment, open the app and check browser DevTools network tab — requests should go to `${VITE_API_URL}/*`.

6) Security
- Do not expose backend secrets in the frontend. Keep the backend `.env` private and rotate credentials if leaked.

If you want, I can also:
- Add a tiny health-check page that pings `${VITE_API_URL}/some-endpoint`.
- Create a GitHub Action to build and deploy to a chosen host.