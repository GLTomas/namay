# Namay.lt

Idea-validation landing page for [Namay](https://namay.lt) — a long-term rental platform being built in Lithuania. 

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Static export (GitHub Pages compatible)
- Formspree for email collection
- Google Analytics 4 (optional)

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Update `.env.local` with your values:

- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — your Formspree form URL
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — your GA4 measurement ID (optional)

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Static files are output to the `out/` directory.

## Deploy to GitHub Pages

1. Push this repository to GitHub
2. Enable GitHub Pages: Settings → Pages → Source: **GitHub Actions**
3. Add repository secrets (optional):
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
4. Configure custom domain `namay.lt` in Pages settings (CNAME file included in `public/`)

The site deploys automatically on push to `main`.

## Form Fields

Submissions include:

| Field | Description |
|-------|-------------|
| `email` | User email address |
| `role` | `tenant` or `landlord` |
| `role_label` | Lithuanian role label |
| `source` | `hero` or `validation` |
| `feedback` | Optional feedback (validation form only) |

## Analytics Events

When GA4 is configured, the following events are tracked:

- `page_view` — page load
- `role_select` — role toggle click
- `signup_submit` — successful form submission

Conversion rate can be computed in GA4 as `signup_submit` / `page_view`.

## License

Private — all rights reserved.
