# Smart Campus Admin (frontend)

Needs Node.js 18+ and your backend running on http://localhost:5000.

    npm install
    npm run dev

Open http://localhost:5173.

- Requests to /api are proxied to http://localhost:5000 (see vite.config.js).
- To call the backend directly instead, put VITE_API_URL=http://localhost:5000/api in .env (the backend must allow CORS).
- Production build: npm run build. The host must forward /api to the backend and serve index.html for all other routes.
- There is no login in this app. Do not expose it publicly without authentication on the backend.
