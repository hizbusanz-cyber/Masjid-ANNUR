# Masjid AN NUR CMS

Payload CMS and Next.js project for the Masjid AN NUR website.

## Required access

Before the CMS can use a persistent database and cloud media, provide:

- Neon PostgreSQL connection string (`DATABASE_URL`)
- Vercel Blob read/write token (`BLOB_READ_WRITE_TOKEN`)
- A random Payload secret (`PAYLOAD_SECRET`)
- CMS domain (`PAYLOAD_PUBLIC_SERVER_URL`)
- Frontend domains allowed by CORS (`CORS_ORIGINS`)
- Initial admin email and temporary password

Use [payload.env.example](./payload.env.example) as the checklist for Vercel Environment Variables.
Do not commit a filled `payload.env` file.

The CMS is a separate Vercel project. The static frontend remains in the repository root.

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Fill the required values.
3. Install dependencies:

```powershell
npm install
```

4. Generate Payload types and import map:

```powershell
npm run generate:types
npm run generate:importmap
```

5. Start the CMS:

```powershell
npm run dev
```

Open `http://localhost:3001/admin`.

## API

Payload REST endpoints are available under `/api`.

- `GET /api/site-content` returns the frontend content aggregate.
- `GET /api/facilities`
- `GET /api/sermons`
- `GET /api/prayer-times`
- `GET /api/contacts`
- `GET /api/news`
- `GET /api/albums`
- `GET /api/media`
- `GET /api/management`
- `GET /api/globals/site-settings`
- `GET /api/globals/mosque-profile`
- `GET /api/globals/donation-info`

Public reads return published content only. Admin and editor users can manage content from `/admin`.
