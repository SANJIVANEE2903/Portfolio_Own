# Portfolio

A React and TypeScript portfolio powered by Vite, with an Express server for the GitHub activity and contact-form API routes.

## Requirements

- Node.js 22.18+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server runs the app and its API routes together.

No API key or password is required to run the portfolio locally. `.env.example` is a template for deployment environments; do not put real credentials in source files or commit local `.env` files.

## Build and run in production mode

```bash
npm run build
NODE_ENV=production npm start
```

The production server serves the build from `dist/` at [http://localhost:3000](http://localhost:3000). In PowerShell, set the environment variable with `$env:NODE_ENV="production"` before running `npm start`.

## Other commands

- `npm run lint` — run the TypeScript check.
- `npm run preview` — preview the Vite build.

The contact form writes submissions to `data/contact_inquiries.jsonl` on the server. Keep that file private and do not commit it.
