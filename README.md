# Espanoria Learning — website

**ESPAÑORIA** · _Español that stays in your memoria._

The website for Espanoria Learning: Spanish summer camps, winter camps and live online Spanish classes for students of IB, Cambridge, OxfordAQA and ICSE schools.

- **Framework:** Next.js 16 (App Router) with React 19, TypeScript (strict), Tailwind CSS 4
- **Pages:** Home, Summer Camp, Winter Camp, Online Classes, About, Contact, Privacy, custom 404
- **Enquiries:** form validated in the browser and on the server (zod), sent by email through a Next.js Server Action (SMTP via Nodemailer)
- **SEO:** per-page metadata and keywords, canonical URLs, Open Graph/Twitter cards with generated share images, JSON-LD structured data, `sitemap.xml`, `robots.txt`, web manifest, favicons — all driven by two environment variables
- **No JavaScript source files:** every source and config file is `.ts`/`.tsx`. Tailwind runs through its Turbopack loader configured in `next.config.ts`, so no PostCSS config file is needed, and ESLint uses `eslint.config.ts`.

---

## 1. Run it on your computer

You need **Node.js 20.9 or newer** (22 LTS recommended).

```bash
npm install                 # install dependencies
cp .env.example .env.local  # create your local settings (edit if needed)
npm run dev                 # start the development server → http://localhost:3000
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (type-checks everything; must pass with zero errors) |
| `npm start` | Runs the production build (run `npm run build` first) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generates route types and runs `tsc --noEmit` |

The enquiry form needs the `SMTP_*` variables (see §5) to actually send email. Without them the form still validates, and shows visitors a friendly message with your email and WhatsApp instead.

---

## 2. Editing the wording

All text lives in **`src/content/`** — you never need to touch the components to change wording.

| File | What it controls |
| --- | --- |
| `site.ts` | Brand name, tagline, contact details, navigation, logo and photo |
| `home.ts` | Every section of the home page |
| `summer-camp.ts`, `winter-camp.ts` | The two camp pages (they share one layout) |
| `online-classes.ts` | Online Classes page |
| `about.ts` | About page (your story) |
| `contact.ts` | Contact page wording |
| `privacy.ts` | Privacy notice |
| `programmes.ts` | The three programme cards used across the site |
| `coming-soon.ts` | Books, YouTube and Instagram (see §8) |
| `references.ts` | Research sources cited on the home page |

**Writing conventions inside any text:**

| Write | Shows as |
| --- | --- |
| `[CAMP DATES]` | A highlighted placeholder (also `[YOUR STORY — a hint]`) |
| `_¡Hola!_` | Spanish in italics, read aloud in Spanish by screen readers |
| `**important**` | Bold |
| `~तुम~` | Hindi, read aloud in Hindi by screen readers |

Enquiry-form options (grades, curricula, programmes) are in `src/lib/enquiry-schema.ts`.

---

## 3. Placeholders to fill in

Every placeholder is highlighted on the page in a dashed terracotta box until you replace it.

**About you** (`src/content/about.ts`, `src/content/home.ts`)
- `[YEARS OF EXPERIENCE]` — years teaching Spanish (home page teaser + About page)
- `[QUALIFICATIONS]` — your degrees/certifications (home page teaser + About page)
- `[YOUR STORY — …]` and `[WHY YOU STARTED ESPANORIA — …]` — your own words for the About page
- `[YOUR PHOTO]` — add your photo (see §4)

**Summer Camp and Winter Camp** (`summer-camp.ts`, `winter-camp.ts` — each camp separately)
- `[AGE GROUP]`, `[CAMP DATES]`, `[DURATION]`, `[DAILY TIMINGS]`, `[LOCATION / MODE]`, `[BATCH SIZE]`, `[FEES]`
- `[WHAT THE FEE INCLUDES]`, `[GROUPING DETAILS]` (how students are grouped, e.g. by age and level)
- `[TIME]` — the times in the sample day schedule
- `[MISSED DAY POLICY]`, `[REFUND POLICY]`
- The camp **activities, outcomes and sample day** are draft suggestions — edit them to match your plan.

**Online Classes** (`online-classes.ts`)
- `[CONFIRM LEVELS OFFERED]` — check the A1–B2 level cards and remove this note
- `[GROUP SIZE]`, `[1-ON-1 DETAILS]`, `[CLASS TIMINGS]`, `[SESSION LENGTH]`, `[PLATFORM]`
- `[GROUP CLASS FEES]`, `[1-ON-1 FEES]`, `[TRIAL CLASS POLICY]`
- `[NEXT STEPS]`, `[MISSED CLASS POLICY]`, `[PROGRESS UPDATES]`, `[REFUND POLICY]`

**Home page** (`home.ts`, `programmes.ts`)
- `[GROUP SIZE]` and `[SESSION LENGTH]` in "Questions parents ask"
- `[AGE GROUP]`, `[CAMP DATES]`, `[CLASS TIMINGS]` on the programme cards

**Privacy** (`privacy.ts`)
- `[RETENTION PERIOD]` — how long you keep enquiry emails (e.g. "12 months")

**Fees tip:** show the full price including all taxes and mandatory charges, and publish your refund policy — Indian advertising rules treat hidden or "from" pricing as misleading.

---

## 4. Adding your logo and photo

**Logo** (shown in the header, footer, home page hero, and used for icons):

1. Put the file in `public/brand/` (a square PNG or SVG, at least 1024 × 1024 px, ideally with a transparent background), e.g. `public/brand/espanoria-logo.png`.
2. In `src/content/site.ts`, set:
   ```ts
   logo: { src: "/brand/espanoria-logo.png", width: 1024, height: 1024 },
   ```
3. Replace the placeholder icons with versions of your logo (same file names, same sizes):
   - `src/app/icon.svg` (or replace it with `src/app/icon.png`, 512 × 512)
   - `src/app/favicon.ico` (16, 32 and 48 px)
   - `src/app/apple-icon.png` (180 × 180, solid background)
   - `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/icons/icon-maskable-512.png` (logo inside the central 80%, solid background)
4. The share images (`src/lib/og-image.tsx`) draw a placeholder emblem; swap the `<svg>` there for your logo, or ask your developer to.

**Photo:** put it in `public/images/` (portrait, ideally 4:5, at least 1200 × 1500 px) and set `founder.photo` in `src/content/site.ts`, e.g. `photo: { src: "/images/astha-sachdeva.jpg", width: 1200, height: 1500 }`.

---

## 5. Enquiry emails (Gmail App Password)

Enquiries are emailed to `ENQUIRY_TO_EMAIL` (asthaesp@gmail.com). Replying to the email answers the parent directly, and each email includes a one-click WhatsApp link to their number.

To send from Gmail:

1. Go to your Google Account → **Security** → turn on **2-Step Verification**.
2. Open <https://myaccount.google.com/apppasswords>, create an App Password named e.g. "Espanoria website", and copy the 16-character password.
3. Set these environment variables (locally in `.env.local`, and on your host — see §6):
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=asthaesp@gmail.com
   SMTP_PASS=<the 16-character app password>
   ENQUIRY_TO_EMAIL=asthaesp@gmail.com
   ```
4. Send a test enquiry from the Contact page and check your inbox (and the spam folder the first time — mark it "Not spam").

Any other SMTP provider (Zoho Mail, Google Workspace on your domain, Brevo, Resend, Amazon SES…) works by changing the same variables — no code changes. If your provider's login is not an email address, also set `ENQUIRY_FROM_EMAIL`.

**Spam protection** is built in: a hidden "honeypot" field, server-side validation, and rate limits (5 enquiries per visitor and 30 in total per 10 minutes).

---

## 6. Deploying to Vercel (Phase 1)

1. Push this repository to GitHub (already done if you are reading this on GitHub).
2. Sign in at <https://vercel.com> with GitHub → **Add New… → Project** → import the repository.
3. Vercel detects Next.js automatically. Leave **Build Command** (`next build`), **Output** and **Install Command** as they are. Under **Node.js Version** choose 22.x (Project → Settings → General) if it is not already selected.
4. Before clicking **Deploy**, open **Environment Variables** and add:

   | Name | Value (Phase 1) | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://<your-project>.vercel.app` | Your production address. You can leave it empty for the very first deploy: the site then uses Vercel's production URL automatically. |
   | `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | Keeps search engines away from the temporary address |
   | `SMTP_HOST` | `smtp.gmail.com` | |
   | `SMTP_PORT` | `465` | |
   | `SMTP_USER` | `asthaesp@gmail.com` | |
   | `SMTP_PASS` | your App Password | Mark as **Sensitive** |
   | `ENQUIRY_TO_EMAIL` | `asthaesp@gmail.com` | |
   | `GOOGLE_SITE_VERIFICATION` | *(optional)* | From Google Search Console, later |
   | `BING_SITE_VERIFICATION` | *(optional)* | From Bing Webmaster Tools, later |

   Apply them to **Production** (and **Preview** if you want previews to send email too).
5. Click **Deploy**. When it finishes, open the `*.vercel.app` URL.
6. Copy the exact production URL into `NEXT_PUBLIC_SITE_URL` (Settings → Environment Variables) and **Redeploy** (Deployments → ⋯ → Redeploy). `NEXT_PUBLIC_*` values are built into the site, so **every change to them needs a redeploy**.
7. Check: `https://<your-project>.vercel.app/robots.txt` should say `Disallow: /`, and the enquiry form should deliver a test email.

> While `NEXT_PUBLIC_ALLOW_INDEXING=false`, robots.txt blocks all crawlers, every page carries `noindex`, and the sitemap is empty. Some link-preview services that respect robots.txt (e.g. LinkedIn) may not show previews until indexing is switched on; WhatsApp previews normally still work.

---

## 7. Moving to espanoria.com (Phase 2)

No code changes are needed.

1. In Vercel: Project → **Settings → Domains** → add `espanoria.com` and `www.espanoria.com`. Choose `espanoria.com` as the primary and let `www` redirect to it.
2. At your domain registrar, add the DNS records Vercel shows (typically an `A` record for `espanoria.com` and a `CNAME` for `www`). Wait until Vercel shows both as **Valid** (HTTPS certificates are issued automatically).
3. In Settings → Environment Variables, change:
   - `NEXT_PUBLIC_SITE_URL` → `https://espanoria.com`
   - `NEXT_PUBLIC_ALLOW_INDEXING` → `true` (once all placeholders are filled in)
4. **Redeploy** the latest production deployment.
5. Verify `https://espanoria.com/robots.txt` now shows `Allow: /` and a `Sitemap:` line, and `https://espanoria.com/sitemap.xml` lists all pages.
6. Recommended: in Vercel → Domains, redirect the old `<your-project>.vercel.app` address to `espanoria.com` (or leave it — every page's canonical URL already points to espanoria.com).
7. Register the site in **Google Search Console** (Domain property for `espanoria.com`, verified by DNS) and submit `https://espanoria.com/sitemap.xml`. Optionally do the same in **Bing Webmaster Tools**. If you verify with an HTML meta tag instead, paste the code into `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` and redeploy.

**Hosting somewhere other than Vercel** (any Node.js host, a VPS, a `.in` domain…): run `npm ci && npm run build`, then `npm start` (set `PORT` if needed) behind HTTPS, with the same environment variables. Nothing in the code depends on Vercel. If you run several server instances, put a reverse proxy in front that sets `X-Forwarded-For` (used by the rate limiter).

---

## 8. SEO: how the site is set up, and what helps it grow

Built in:
- Unique title, description and keywords for every page; canonical URLs; `lang="en-IN"`
- Open Graph and Twitter cards with a branded share image for each page
- JSON-LD structured data: EducationalOrganization, WebSite, Person (About), Course (camps and classes), FAQPage and BreadcrumbList
- `sitemap.xml`, `robots.txt` and a web manifest, all driven by the two environment variables
- Fast, mostly static pages, self-hosted fonts and almost no client-side JavaScript (good for Core Web Vitals)
- Accessible markup (tested with axe — no violations), which search engines also reward

What actually moves rankings (honest advice):
1. **Switch indexing on as soon as the placeholders are filled** — Google cannot rank a `noindex` site.
2. **Create a free Google Business Profile** for Espanoria Learning (it is the biggest lever for searches like "Spanish classes near me").
3. **Link to the site** from your LinkedIn profile, WhatsApp Business profile, and — when they launch — your YouTube and Instagram.
4. **Add real content over time**: genuine testimonials (with written permission), photos from camps (with parental consent), and when you start them, short articles or videos.
5. If the business is based in a particular city (e.g. Gurugram), add it to the page keywords and to the camp location text — local searches matter.

Google ignores the `keywords` meta tag; it is included as requested, but the points above are what count.

---

## 9. Launching Books, YouTube and Instagram later

They are listed in `src/content/coming-soon.ts` and appear as "Coming soon" on the home page and in the footer. When one launches:

1. Change its `status` to `"live"` and add its `href` (e.g. your YouTube channel URL) — the footer and home page will turn it into a link automatically.
2. For Books, you will likely want a full page: add `src/app/spanish-textbooks/page.tsx` plus a content file, add it to `primaryNav` in `site.ts`, and to `src/app/sitemap.ts`.

---

## 10. Content, research and compliance notes

- **Research claims on the home page** come with visible sources (`src/content/references.ts`), as the ASCI Code requires for research-based claims. Every source was checked against its publisher's record (DOI/abstract or official page) in October 2026. Wording deliberately avoids over-claiming (no guaranteed grades, no "scientifically proven", no "best in India").
- **Bilingual "brain benefits"**: the home page explains honestly that current research does not support claims that bilingualism makes children smarter or prevents dementia. If you want to change this section, keep to verified wording — such claims are health claims under advertising rules.
- **Exam boards**: the site describes curricula in plain text only and states that Espanoria is independent (no logos, no "approved" or "partner" claims).
- **Children's data**: the form asks a parent/guardian (or an adult student) to confirm consent, collects only what is needed, and the privacy notice explains how it is used. Have the privacy notice reviewed professionally as the Digital Personal Data Protection Rules come into force.
- **Testimonials**: add only real ones, with written consent, and do not publish results claims unless they are documented and current.
- **Re-check these date-sensitive facts each year** (in `src/content/home.ts`): Spanish speaker numbers (Instituto Cervantes publishes a new yearbook each October), the Nobel Prize count, university admission recommendations, the India–Spain figures, and exam-board syllabuses (the IB's new Language B and ab initio courses start in August 2027).

---

## 11. Project structure

```
├── .env.example            # every environment variable, documented
├── next.config.ts          # security headers, Tailwind loader, typed routes
├── eslint.config.ts
├── tsconfig.json           # strict TypeScript
├── public/icons/           # app icons (replace with your logo)
└── src/
    ├── app/                # pages, layout, sitemap, robots, manifest, icons, share images
    │   ├── contact/actions.ts   # the enquiry Server Action
    │   └── …/page.tsx
    ├── assets/fonts/       # fonts for share images (SIL Open Font License)
    ├── components/
    │   ├── brand/          # Logo (placeholder ⇄ real logo), Wordmark, Portrait
    │   ├── forms/          # EnquiryForm (client component)
    │   ├── home/           # home-page sections
    │   ├── layout/         # Header, MobileMenu, NavLinks, Footer, WhatsApp button, SkipLink
    │   ├── sections/       # shared sections (cards, FAQ, CTA, facts, schedule…)
    │   ├── seo/            # JSON-LD
    │   ├── templates/      # CampPage (shared by both camps)
    │   └── ui/             # buttons, icons, containers, headings, rich text
    ├── content/            # ALL editable wording (see §2)
    └── lib/                # site config (env vars), SEO, structured data, form schema, mailer, rate limit
```

### Technical notes
- **Design tokens** (colours, fonts) are in `src/app/globals.css` under `@theme`; change a hex value there and the whole site follows.
- **ESLint 9** is used because the plugins bundled with `eslint-config-next` 16.4 support ESLint up to 9.
- `npm audit` reports advisories only in development tooling (the `braces` package inside the Next.js ESLint plugin, for which no fixed version exists yet). It is not part of the website that visitors load; production dependencies report **0 vulnerabilities** (`npm audit --omit=dev`).
- `next build` uses Turbopack (the Next.js 16 default). Building with `--webpack` would need a PostCSS config for Tailwind.
