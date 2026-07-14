# Portfolio Mail API

Express backend for the portfolio contact form. It validates contact messages, rate-limits abuse, escapes user input before rendering email HTML, and sends mail through Resend.

## Endpoints

- `GET /health` - service healthcheck
- `POST /send-email` - current frontend contact endpoint
- `POST /api/contact` - equivalent contact endpoint for future API naming

## Environment Variables

Copy `.env.example` to `.env` locally and configure these values:

```env
NODE_ENV=production
PORT=5000
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
RESEND_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
CONTACT_TO_EMAIL=your-email@example.com
ALLOWED_ORIGINS=https://your-frontend.onrender.com,https://your-frontend.vercel.app,http://localhost:5173
CONTACT_RATE_LIMIT_WINDOW_MS=900000
CONTACT_RATE_LIMIT_MAX=5
JSON_BODY_LIMIT=20kb
```

## Local Development

```bash
npm install
npm run dev
```

Then call:

```bash
POST http://localhost:5000/send-email
```

with JSON:

```json
{
  "name": "Visitor",
  "email": "visitor@example.com",
  "subject": "Hello",
  "message": "I want to contact you."
}
```

## Deploy Notes

This service is API-only. Deploy it as a separate backend service on Render, Railway, Fly.io, or another Node.js host.

Recommended Render settings:

- Build Command: `npm install`
- Start Command: `npm start`
- Environment: Node
- Root Directory: `resend-server` if deploying from the portfolio monorepo

If this folder is moved into its own repository, deploy it from the repository root. You can also use the included `render.yaml` as a Render Blueprint.

After deployment, update the frontend API base URL to this backend URL.

Frontend environment variable:

```env
VITE_API_BASE_URL=https://your-mail-api.onrender.com
```

Backend `ALLOWED_ORIGINS` must include every frontend domain that is allowed to call this API, for example your Render frontend URL, Vercel frontend URL, and local development URL.

## Security Checklist

- Never commit `.env` or API keys.
- Restrict `ALLOWED_ORIGINS` to your real frontend domains.
- Rotate the Resend API key if it was ever committed or exposed.
- Use a verified Resend domain for production sender email.
- Keep rate limits conservative for a public portfolio form.
