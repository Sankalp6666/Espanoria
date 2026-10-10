# Espanoria Learning — website

**ESPAÑORIA** · _Español that stays in your memoria._

The website for Espanoria Learning: Spanish summer camps, winter camps and live online Spanish classes for students of IB, Cambridge, OxfordAQA and ICSE schools.

- **Framework:** Next.js 16 (App Router) with React 19, TypeScript (strict), Tailwind CSS 4
- **Pages:** Home, Summer Camp, Winter Camp, Online Classes, About, Contact, Privacy, custom 404
- **13 languages:** English (the original) plus Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese and Urdu (right-to-left), each at its own address (`/hi`, `/ta/about`, …) with a language menu on every page — see §3
- **Light and dark mode:** follows the visitor's device setting, with a switch in the header; no flash of the wrong colours on load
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
| `npm run translations:check` | Lists sentences that are missing or out of date in each language, and fails if a translation damaged a placeholder or Spanish word (§3) |

The enquiry form needs the `SMTP_*` variables (see §6) to actually send email. Without them the form still validates, and shows visitors a friendly message with your email and WhatsApp instead.

---

## 2. Editing the wording

All text lives in **`src/content/`** — you never need to touch the components to change wording.

| File | What it controls |
| --- | --- |
| `facts.ts` | **Dates, fees, timings, ages, group sizes, years of experience** — filled in once for every language (§4) |
| `site.ts` | Brand name, logo and photo, tagline, contact details, navigation |
| `ui.ts` | Small interface wording: menu labels, buttons, footer, screen-reader text, 404 page |
| `home.ts` | Every section of the home page |
| `summer-camp.ts`, `winter-camp.ts` | The two camp pages (they share one layout) |
| `online-classes.ts` | Online Classes page |
| `about.ts` | About page (your story) |
| `contact.ts` | Contact page wording and everything the enquiry form says (labels, options, error messages) |
| `privacy.ts` | Privacy notice |
| `programmes.ts` | The three programme cards used across the site |
| `coming-soon.ts` | Books, YouTube and Instagram (see §10) |
| `references.ts` | Research sources cited on the home page |

**Writing conventions inside any text:**

| Write | Shows as |
| --- | --- |
| `[CAMP DATES]` | A highlighted placeholder (also `[YOUR STORY — a hint]`) |
| `_¡Hola!_` | Spanish in italics, read aloud in Spanish by screen readers |
| `**important**` | Bold |
| `~तुम~` | Hindi, read aloud in Hindi by screen readers |
| `{summerCamp.fees}` | A detail from `facts.ts`, filled in automatically |
| `{count}`, `{link}`, `{year}` | Filled in by the website itself — leave these as they are |

The form's rules (which grades, curricula and programmes exist) are in `src/lib/enquiry-schema.ts`; their wording is in `contact.ts`.

---

## 3. Languages

The site is published in 13 languages. English pages keep their usual addresses (`/about`); each other language has a prefix:

| Language | Address | | Language | Address |
| --- | --- | --- | --- | --- |
| Hindi (हिन्दी) | `/hi` | | Kannada (ಕನ್ನಡ) | `/kn` |
| Bengali (বাংলা) | `/bn` | | Malayalam (മലയാളം) | `/ml` |
| Marathi (मराठी) | `/mr` | | Punjabi (ਪੰਜਾਬੀ) | `/pa` |
| Telugu (తెలుగు) | `/te` | | Odia (ଓଡ଼ିଆ) | `/or` |
| Tamil (தமிழ்) | `/ta` | | Assamese (অসমীয়া) | `/as` |
| Gujarati (ગુજરાતી) | `/gu` | | Urdu (اردو, right-to-left) | `/ur` |

**How it works.** The English wording in `src/content/` is the original. Each language has one file in `src/i18n/translations/` (e.g. `hi.ts`) that maps every English sentence to its translation. Spanish words (`_…_`), placeholders (`[…]`), details from `facts.ts` (`{…}`), brand, exam-board and curriculum names stay exactly as they are in every language, as do the research citations. Each translated page shows a short note that it is a translation, with a link to the English page.

**When you change English wording**, that sentence shows in English on the other language pages until its translation is updated — nothing breaks. Run `npm run translations:check` to see which sentences need a new translation in each language, then add them to each language file (keep the English sentence as the key, exactly as written).

**Please have the translations checked by native speakers** before you rely on them, especially the privacy notice. They were machine-translated and reviewed against the English with strict rules (no added or stronger claims, all hedges kept, numbers unchanged), but a fluent human reader will always catch things a machine misses.

To add another language: add its code to `src/i18n/locales.ts`, a translation file in `src/i18n/translations/`, its loader in `src/i18n/content.ts` and the checker in `scripts/check-translations.ts`, and (for a new script) a font in `src/lib/fonts.ts`.

**Share images** (the picture shown when a page is shared on WhatsApp or LinkedIn) are always in English: the image generator cannot draw Indian scripts correctly.

---

## 4. Placeholders to fill in

Every placeholder is highlighted on the page in a dashed terracotta box until you replace it.

### Filled in once, for every language — `src/content/facts.ts`

These details appear in several places and in all 13 languages. Replace the bracketed text with the real value and every page in every language updates. Write values that read well in any language (e.g. `8–14`, `1–12 June 2027`, `₹12,000`, `9:30 am – 12:30 pm`).

| In `facts.ts` | What to write |
| --- | --- |
| `teacher.yearsOfExperience` | Already filled in: `5+` (from your CV). Update it as the years go by |
| `summerCamp.ages`, `.groupSize` | Already filled in: `6+` and `9` |
| `winterCamp.…` | The same for the Winter Camp |
| `onlineClasses.groupFees`, `.oneToOneFees` | Online class fees still to fill in. Already filled in: `platform` (`Google Meet`) |
| `privacy.retentionPeriod` | How long you keep enquiry emails, e.g. `12 months` |

If a value contains English words (e.g. `10 days`), you can add its translation to each language file like any other sentence; otherwise it shows as written.

### Written in the wording files (translate them too once written)

**About you** (`about.ts`)
- Your story, qualifications, teaching experience and awards are written from your CV. Please read them once and correct anything that is not exactly right. Your current school is deliberately not named anywhere.
- Your photo — add it (see §5)

**Summer Camp and Winter Camp** (`summer-camp.ts`, `winter-camp.ts` — each camp separately)
- The dates, duration, daily timings, in-person venue, fees, what the fee includes and the times in the sample day are shown as "To be finalised soon". When they are decided, replace that wording in `summer-camp.ts` / `winter-camp.ts` (and the "Dates to be finalised soon" line in `programmes.ts`); the sample-day slots accept an optional `time`.
- Winter Camp only: `[REFUND POLICY]` (the Summer Camp policy is already written)
- Already written: in person and online, groups of 9, and the junior (6–9), middle (10–14) and senior (14+) age groups.
- The camp **activities, outcomes and sample day** are draft suggestions — edit them to match your plan.

**Online Classes** (`online-classes.ts`)
- Fees only (in `facts.ts`, above). Online classes have no refund policy, and the website does not mention one.
- Already written: session length (1 hour or 1½ hours; 1 hour 45 minutes to 2 hours for groups of 6), one-to-one classes and groups of 2–3 or 4–6, levels A1–B2, the free trial class (which also finds the starting level), class days agreed with parents, Google Meet, monthly PTMs, and lessons mainly in English or in Hindi when a student is more comfortable in it.

**Fees tip:** show the full price including all taxes and mandatory charges — Indian advertising rules treat hidden or "from" pricing as misleading.

---

## 5. Your logo and photo

**Logo.** Your round ESPAÑORIA logo is in place: header, footer, home page, 404 page, share images, browser tab icon and phone home-screen icons. The files are:

- `public/brand/espanoria-logo.png` (640 × 640, transparent background) — the logo used on the pages and share images
- `src/app/icon.png` (192 × 192), `src/app/favicon.ico` (16, 32, 48 px), `src/app/apple-icon.png` (180 × 180)
- `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (home-screen icons)

They were cut from the image you supplied as a circle, so its background (including the small mark in the corner) is not shown. To update the logo later, replace these files with new versions of the same names and sizes; if the logo's size changes, update `brand.logo` in `src/content/site.ts`.

**Photo:** put it in `public/images/` (portrait, ideally 4:5, at least 1200 × 1500 px) and set `brand.founder.photo` in `src/content/site.ts`, e.g. `photo: { src: "/images/astha-sachdeva.jpg", width: 1200, height: 1500 }`.

---

## 6. Enquiry emails (Gmail App Password)

Enquiries are emailed to `ENQUIRY_TO_EMAIL` (asthaesp@gmail.com), always in English, whichever language the parent used — each email says which language version of the site they wrote from, so you can reply in a language they are comfortable with. Replying to the email answers the parent directly, and each email includes a one-click WhatsApp link to their number.

To send from Gmail:

1. Go to your Google Account → **Security** → turn on **2-Step Verification**.
2. Open <https://myaccount.google.com/apppasswords>, create an App Password named e.g. "Espanoria website", and copy the 16-character password.
3. Set these environment variables (locally in `.env.local`, and on your host — see §7):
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

## 7. Deploying to Vercel (Phase 1)

1. Push this repository to GitHub (already done if you are reading this on GitHub). Merge the open pull request into `main`, and make `main` the default branch (GitHub → repository **Settings → General → Default branch**), so Vercel publishes `main`.
2. Sign in at <https://vercel.com> with GitHub → **Add New… → Project** → import the repository. (Later: Project → **Settings → Git → Production Branch** shows which branch goes live; it should be `main`.)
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

## 8. Moving to espanoria.com (Phase 2)

No code changes are needed.

1. In Vercel: Project → **Settings → Domains** → add `espanoria.com` and `www.espanoria.com`. Choose `espanoria.com` as the primary and let `www` redirect to it.
2. At your domain registrar, add the DNS records Vercel shows (typically an `A` record for `espanoria.com` and a `CNAME` for `www`). Wait until Vercel shows both as **Valid** (HTTPS certificates are issued automatically).
3. In Settings → Environment Variables, change:
   - `NEXT_PUBLIC_SITE_URL` → `https://espanoria.com`
   - `NEXT_PUBLIC_ALLOW_INDEXING` → `true` (once all placeholders are filled in)
4. **Redeploy** the latest production deployment.
5. Verify `https://espanoria.com/robots.txt` now shows `Allow: /` and a `Sitemap:` line, and `https://espanoria.com/sitemap.xml` lists all pages in all 13 languages.
6. Recommended: in Vercel → Domains, redirect the old `<your-project>.vercel.app` address to `espanoria.com` (or leave it — every page's canonical URL already points to espanoria.com).
7. Register the site in **Google Search Console** (Domain property for `espanoria.com`, verified by DNS) and submit `https://espanoria.com/sitemap.xml`. Optionally do the same in **Bing Webmaster Tools**. If you verify with an HTML meta tag instead, paste the code into `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` and redeploy.

**Hosting somewhere other than Vercel** (any Node.js host, a VPS, a `.in` domain…): run `npm ci && npm run build`, then `npm start` (set `PORT` if needed) behind HTTPS, with the same environment variables. Nothing in the code depends on Vercel. Put a reverse proxy (nginx, Caddy…) in front rather than exposing `npm start` directly, and make it **replace** the visitor-address headers instead of passing on what the browser sent — in nginx, `proxy_set_header X-Real-IP $remote_addr;` and `proxy_set_header X-Forwarded-For $remote_addr;`. The enquiry rate limiter uses `X-Real-IP` first; otherwise it takes the `X-Forwarded-For` entry added by your own proxies, counted from the right (set `TRUSTED_PROXY_HOPS` to the number of proxies in front of the site; default 1). Vercel already does this for you.

---

## 9. SEO: how the site is set up, and what helps it grow

Built in:
- Unique title, description and keywords for every page in every language; canonical URLs; correct `lang`/`dir` on each language version
- `hreflang` links between the 13 language versions of each page (in the page head and in the sitemap), with English as the default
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

## 10. Launching Books, YouTube and Instagram later

They are listed in `src/content/coming-soon.ts` and appear as "Coming soon" on the home page and in the footer. When one launches:

1. Change its `status` to `"live"` and add its `href` (e.g. your YouTube channel URL) — the footer and home page will turn it into a link automatically.
2. For Books, you will likely want a full page: add a content file and a page component (like `src/components/pages/about-page.tsx`), route files in both `src/app/(en)/spanish-textbooks/` and `src/app/[locale]/spanish-textbooks/` (copy the About ones), add it to `navigation.primary` in `site.ts` and to `src/app/sitemap.ts`, then translate the new wording.

---

## 11. Content, research and compliance notes

- **Research claims on the home page** come with visible sources (`src/content/references.ts`), as the ASCI Code requires for research-based claims. Every source was checked against its publisher's record (DOI/abstract or official page) in October 2026. Wording deliberately avoids over-claiming (no guaranteed grades, no "scientifically proven", no "best in India").
- **Bilingual "brain benefits"**: the home page explains honestly that current research does not support claims that bilingualism makes children smarter or prevents dementia. If you want to change this section, keep to verified wording — such claims are health claims under advertising rules.
- **Exam boards**: the site describes curricula in plain text only and states that Espanoria is independent (no logos, no "approved" or "partner" claims).
- **Children's data**: the form asks a parent/guardian (or an adult student) to confirm consent, collects only what is needed, and the privacy notice explains how it is used. Have the privacy notice reviewed professionally as the Digital Personal Data Protection Rules come into force.
- **Testimonials**: add only real ones, with written consent, and do not publish results claims unless they are documented and current.
- **Re-check these date-sensitive facts each year** (in `src/content/home.ts`): Spanish speaker numbers (Instituto Cervantes publishes a new yearbook each October), the Nobel Prize count, university admission recommendations, the India–Spain figures, and exam-board syllabuses (the IB's new Language B and ab initio courses start in August 2027).

---

## 12. Project structure

```
├── .env.example            # every environment variable, documented
├── next.config.ts          # security headers, Tailwind loader, typed routes, global 404
├── eslint.config.ts
├── tsconfig.json           # strict TypeScript
├── scripts/check-translations.ts   # npm run translations:check
├── public/brand/, public/icons/    # logo and home-screen icons
└── src/
    ├── app/
    │   ├── (en)/           # English pages (no address prefix) + their share images
    │   ├── [locale]/       # the same pages for the 12 other languages (/hi, /ta …)
    │   ├── global-not-found.tsx    # one 404 page for every language
    │   ├── manifest.webmanifest/   # web app manifest (each language has its own)
    │   └── sitemap, robots, icons, globals.css
    ├── assets/fonts/       # fonts for share images and Urdu (SIL Open Font License)
    ├── components/
    │   ├── brand/          # Logo, Wordmark, Portrait
    │   ├── forms/          # EnquiryForm (client component)
    │   ├── home/           # home-page sections
    │   ├── layout/         # page shell, Header, menus, language list, theme switch, Footer…
    │   ├── pages/          # one component per page, shared by every language
    │   ├── sections/       # shared sections (cards, FAQ, CTA, facts, schedule…)
    │   ├── seo/            # JSON-LD
    │   ├── templates/      # CampPage (shared by both camps)
    │   └── ui/             # buttons, icons, containers, headings, rich text
    ├── content/            # ALL editable wording, in English (see §2)
    ├── i18n/               # languages, translation files, translation lookup
    └── lib/                # site config (env vars), SEO, structured data, form schema,
                            # enquiry Server Action, mailer, rate limit, fonts
```

### Technical notes
- **Design tokens** are in `src/app/globals.css`. The brand palette is navy, terracotta, gold and cream, plus colours of the Spanish-speaking world: saffron, coral, bougainvillea pink, lavender and Mediterranean teal. The semantic colours (`paper`, `card`, `heading`, `ink`, `accent`, …) have a light and a dark value, which is how dark mode works. Text/background pairs meet WCAG AA contrast in both modes.
- **Gradients and motion** are defined once in `globals.css`: brand and programme gradients (`--gradient-*`), the drifting colour lights (`Glow` component), gradient buttons (`.btn-*`), lifting cards with a multicolour border (`.card-premium`) and six accent colours that card grids take in turn (`.accent-cycle`). Every animation is switched off for visitors who ask their device for reduced motion, and the drifting lights only move on tablets and larger screens.
- **Dark mode** follows the device setting. The header switch stores the visitor's choice in their browser (`localStorage`, key `espanoria-theme`); a tiny inline script applies it before the page paints.
- **Languages**: two root layouts — `(en)` for English and `[locale]` for the rest (all pre-built; unknown prefixes return 404). Each Indian script has its own Noto font from Google Fonts, served from this website and downloaded only on pages in that script. Urdu's Noto Nastaliq Urdu is set up in `globals.css` (limited to Arabic-script letters and placed ahead of the Latin fonts), because the automatic Times New Roman/Arial stand-ins that `next/font` adds for the Latin fonts contain Arabic letters on Windows and macOS.
- **Contact page** is pre-built like every other page; a link such as `/contact?interest=summer-camp` pre-ticks that programme in the browser.
- **ESLint 9** is used because the plugins bundled with `eslint-config-next` 16.4 support ESLint up to 9.
- `npm audit` reports advisories only in development tooling (the `braces` package inside the Next.js ESLint plugin, for which no fixed version exists yet). It is not part of the website that visitors load; production dependencies report **0 vulnerabilities** (`npm audit --omit=dev`).
- `next build` uses Turbopack (the Next.js 16 default). Building with `--webpack` would need a PostCSS config for Tailwind.
