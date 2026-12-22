# Personal Portfolio — Future Technology Innovator

A minimal, editorial-grade personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL` and optional email service credentials (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
3. Run development server:
   ```bash
   npm run dev
   ```
4. Verify TypeScript, lint, and production build:
   ```bash
   npm run typecheck && npm run lint && npm run build
   ```

## Editing Content

All personal details, skills, projects, research notes, education, and blog articles live in `src/data/*.ts`. Replace all `[Placeholder]` entries with your verified details.
