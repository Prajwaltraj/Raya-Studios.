# RAYA — Full-Stack & UI/UX Studio Portfolio

A complete, production-ready freelance portfolio for **RAYA**, a two-person studio led by **Yashaswi PM** (full-stack developer) and **Prajwal T Raj** (UI/UX designer).

Built with **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Prisma**.

---

## ✦ Running locally

```bash
# 1. Clone
git clone <repo-url> && cd work-portfolio-2

# 2. Copy environment file and fill in your values
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Push the database schema (creates prisma/dev.db)
npx prisma db push

# 5. Start the development server
npm run dev
```

The site is now live at **http://localhost:3000**.

> The video intro (`/assets/intro.mp4`), logo (`/assets/logo.webp`), and founder photos (`/assets/yashaswi.jpg`, `/assets/prajwal.jpg`) must be in `public/assets/`. They are already in place.

---

## ✦ Adding or updating a project

1. **Open** `src/data/projects.json`.
2. **Add or edit** an entry following this shape:

```json
{
  "slug": "my-project",
  "title": "My Project",
  "category": "Full-Stack / AI",
  "role": "Full-Stack Development",
  "description": "One-paragraph description of what the project does.",
  "stack": ["Next.js", "Python", "Tailwind CSS"],
  "liveUrl": "https://my-project.com",
  "repoUrl": "https://github.com/pmyashaswi-hub/my-project",
  "images": ["/projects/my-project/1.jpg", "/projects/my-project/2.jpg"],
  "featured": true
}
```

3. **Add screenshots** (optional) under `public/projects/<slug>/1.jpg`, `2.jpg`, etc.  
   Projects without images show a styled placeholder card automatically.

4. **Restart** the dev server (`npm run dev`) — changes appear instantly in the film reel.

---

## ✦ Changing bios

Edit **`src/components/home/AboutFounders.tsx`** — the bio text is hardcoded in that file.  
Search for the paragraph starting with `"I build full-stack"` (Yashaswi) or `"I design interfaces"` (Prajwal).

---

## ✦ Changing the contact email

The displayed contact email lives in **`src/components/home/ContactSection.tsx`** — search for `hello@raya.studio` and replace it.

For the email that actually *receives* form submissions, set `CONTACT_TO` in your `.env` file (and configure SMTP credentials).

---

## ✦ Environment variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | SQLite path (`file:./dev.db`) or Postgres URL |
| `ADMIN_EMAILS` | — | Comma-separated emails that can access `/admin` |
| `NEXT_PUBLIC_APP_URL` | — | Public URL of the site |
| `DEV_ADMIN_BYPASS` | — | `"true"` to access `/admin` locally without Clerk |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | — | Clerk publishable key (optional — auth degrades gracefully) |
| `CLERK_SECRET_KEY` | — | Clerk secret key |
| `SMTP_HOST` | — | SMTP server hostname (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | — | SMTP port (`587` for TLS, `465` for SSL) |
| `SMTP_USER` | — | SMTP username / email address |
| `SMTP_PASS` | — | SMTP password or app-specific password |
| `CONTACT_TO` | — | Email address that receives contact form submissions |

> **Without SMTP configured**, form submissions are logged to the server console in development and still saved to the database.

---

## ✦ Deploying on Vercel

1. Push the repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add all environment variables from your `.env` file in the Vercel dashboard (Settings → Environment Variables).
4. For the database on Vercel, switch `DATABASE_URL` to a hosted provider such as [Neon](https://neon.tech) (Postgres) and update `prisma/schema.prisma` to use `provider = "postgresql"`.
5. Deploy — Vercel auto-detects Next.js and builds everything.

---

## ✦ Project structure

```
src/
  app/
    (public)/page.tsx       ← Home page (intro + all sections)
    api/contact/route.ts    ← Contact form API (Zod + Nodemailer + Prisma)
    admin/                  ← Founder dashboard (Clerk-protected)
    layout.tsx              ← Root layout (Inter font, metadata, OG tags)
  components/
    home/
      IntroSequence.tsx     ← Video intro + logo reveal animation
      Hero.tsx              ← Full-screen hero section
      AboutFounders.tsx     ← Blended photo + bio cards
      ProjectsReel.tsx      ← Film-strip marquee + detail panel
      ServicesMatrix.tsx    ← Two-column services
      ProcessSection.tsx    ← Five-step process timeline
      ContactSection.tsx    ← Contact form + sidebar
    layout/
      Header.tsx            ← Sticky nav (RAYA logo, links, mobile menu)
      Footer.tsx            ← Sage footer with social links
  data/
    projects.json           ← All project entries (edit here to add projects)
    studio.ts               ← Legacy studio data (admin dashboard still uses this)
  lib/
    prisma.ts               ← Prisma client singleton
    schemas.ts              ← Zod schemas
public/
  assets/
    intro.mp4               ← 8-second intro video
    logo.webp                ← RAYA logo
    yashaswi.jpg            ← Yashaswi's photo
    prajwal.jpg             ← Prajwal's photo
  projects/<slug>/          ← Project screenshots (1.jpg, 2.jpg, …)
```
