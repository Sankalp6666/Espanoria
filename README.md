# Espanoria Learning — website

**ESPAÑORIA** · _Español that stays in your memoria._

The website for Espanoria Learning: Spanish summer camps, winter camps and live online Spanish classes for students of IB, Cambridge, OxfordAQA and ICSE schools.

- **Framework:** Next.js 16 (App Router) with React 19, TypeScript (strict), Tailwind CSS 4
- **Pages:** Home, Summer Camp, Winter Camp, Online Classes, About, Contact, Privacy, custom 404
- **13 languages:** English (the original) plus Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese and Urdu (right-to-left), each at its own address (`/hi`, `/ta/about`, …) with a language menu on every page — see §3
- **Light and dark mode:** follows the visitor's device setting, with a switch in the header; no flash of the wrong colours on load
- **Enquiries:** no forms. The Contact page and every call-to-action send parents to email, phone, WhatsApp or LinkedIn, so the site collects no personal data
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
| `contact.ts` | Contact page wording (contact details live in `site.ts`) |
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
| `summerCamp.ages`, `.seats`, `.fees` | Already filled in: `6+`, `15` seats in each age group, and `₹1,200` per student |
| `winterCamp.…` | The same for the Winter Camp: `6+`, `15` seats in each age group, `₹850` per student |
| `onlineClasses.oneToOneFees`, `.smallGroupFees`, `.groupFees` | Already filled in, each for 16 classes: `₹2,100` one-to-one, `₹2,000` per student in groups of 2 or 3, `₹1,700` per student in groups of 4 to 6. Also filled in: `platform` (`Google Meet`) |

If a value contains English words (e.g. `10 days`), you can add its translation to each language file like any other sentence; otherwise it shows as written.

### Written in the wording files (translate them too once written)

**About you** (`about.ts`)
- Your story, qualifications, teaching experience and awards are written from your CV. Please read them once and correct anything that is not exactly right. Your current school is deliberately not named anywhere.
- Your photo — added (see §5 to change it)

**Summer Camp and Winter Camp** (`summer-camp.ts`, `winter-camp.ts` — each camp separately)
- Registration is shown as "opens soon" (badge at the top of each camp page, the camp cards in `programmes.ts`, the "How do I register?" answer and the closing call to action).
- **Summer Camp:** 1–20 June (20 days), ₹1,200 per student for the full camp, 15 seats in each age group.
- **Winter Camp:** 23 December – 5 January (14 days), ₹850 per student for the full camp, 15 seats in each age group.
- Both camps: the daily timings and the times in the sample day are "To be announced soon"; the in-person venue row says "Ask us on WhatsApp or by email" and links to the Contact page (the "When and where" FAQ does the same); what else the fee includes "will be finalised soon" (in the fee FAQ answer). No year is shown on any date. All fees (camps and online classes) are shown as including taxes.
- When any of these are decided, replace that wording in `summer-camp.ts` / `winter-camp.ts` (and the card line in `programmes.ts`); the sample-day slots accept an optional `time`. Fees and seats are in `facts.ts`.
- Already written for both camps: the cancellation and refund policy (one week's notice; refunds for a valid reason).
- Already written: in person and online, and the junior (6–9), middle (10–14) and senior (14+) age groups.
- The camp **activities, outcomes and sample day** are draft suggestions — edit them to match your plan.
- The camps' **main focus is learning the Spanish language**; culture from the Spanish-speaking world is one part of the camp, never the main focus. Keep new camp wording that way.

**Online Classes** (`online-classes.ts`)
- Fees are filled in (in `facts.ts`, above). Online classes have no refund policy, and the website does not mention one.
- Already written: session length (1 hour or 1½ hours; 1 hour 45 minutes to 2 hours for groups of 6), one-to-one classes and groups of 2–3 or 4–6, levels A1–B2, the free trial class (which also finds the starting level), class days agreed with parents, Google Meet, monthly PTMs, and lessons mainly in English or in Hindi when a student is more comfortable in it.

**Fees tip:** show the full price including all taxes and mandatory charges — Indian advertising rules treat hidden or "from" pricing as misleading.

---

## 5. Your logo and photo

**Logo.** Your round ESPAÑORIA logo is in place: header, footer, home page, 404 page, share images, browser tab icon and phone home-screen icons. The files are:

- `public/brand/espanoria-logo.png` (640 × 640, transparent background) — the logo used on the pages and share images
- `src/app/icon.png` (192 × 192), `src/app/favicon.ico` (16, 32, 48 px), `src/app/apple-icon.png` (180 × 180)
- `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (home-screen icons)

They were cut from the image you supplied as a circle, so its background (including the small mark in the corner) is not shown. To update the logo later, replace these files with new versions of the same names and sizes; if the logo's size changes, update `brand.logo` in `src/content/site.ts`.

**Photo:** `public/images/astha-sachdeva.png` (360 × 450, cropped to 4:5 from the original at full resolution for the arch frame on the home and About pages), set in `brand.founder.photo` in `src/content/site.ts`. It is served exactly as it is, with no resizing or re-compression. To change it, replace the file with another portrait (ideally 4:5; a larger original, e.g. 1200 × 1500 px, looks sharper on high-resolution screens) and update the width and height there.

---

## 6. Enquiries

The website has no form. Parents contact you directly by email, phone, WhatsApp or LinkedIn, from the Contact page and from the buttons on every page, so no email account or password needs to be connected to the site.

The contact details themselves (email address, phone number, WhatsApp link and LinkedIn profile) are set once in `src/content/site.ts`.

---

## 7. Deploying to Vercel (Phase 1)

1. Push this repository to GitHub (already done if you are reading this on GitHub). Merge the open pull request into `main`, and make `main` the default branch (GitHub → repository **Settings → General → Default branch**), so Vercel publishes `main`.
2. Sign in at <https://vercel.com> with GitHub → **Add New… → Project** → import the repository. (Later: Project → **Settings → Git → Production Branch** shows which branch goes live; it should be `main`.)
3. Vercel detects Next.js automatically. Leave **Build Command** (`next build`), **Output** and **Install Command** as they are. Under **Node.js Version** choose 22.x (Project → Settings → General) if it is not already selected.
4. Before clicking **Deploy**, open **Environment Variables** and add:

   | Name | Value (Phase 1) | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://<your-project>.vercel.app` | Your production address. You can leave it empty for the very first deploy: the site then uses Vercel's production URL automatically. |
   | `NEXT_PUBLIC_ALLOW_INDEXING` | `true` for production | `false` keeps search engines away (use it for previews and test sites). **Indexing is switched ON for the production site** (decided by the owner on 2026-10-16, while some camp details were still "soon"). |
   | `GOOGLE_SITE_VERIFICATION` | *(optional)* | From Google Search Console. The current code is already written in `src/content/search-engines.ts`; a value set here wins over it. |
   | `BING_SITE_VERIFICATION` | *(optional)* | From Bing Webmaster Tools, later (or write it in `src/content/search-engines.ts`). |

   Apply them to **Production** (and **Preview** if you use preview deployments).
5. Click **Deploy**. When it finishes, open the `*.vercel.app` URL.
6. Copy the exact production URL into `NEXT_PUBLIC_SITE_URL` (Settings → Environment Variables) and **Redeploy** (Deployments → ⋯ → Redeploy). `NEXT_PUBLIC_*` values are built into the site, so **every change to them needs a redeploy**.
7. Check: `https://<your-project>.vercel.app/robots.txt` should say `Allow: /` (indexing on) or `Disallow: /` (indexing off).

> **Current setting: `true` (indexing on) in Vercel's Production environment.** While `NEXT_PUBLIC_ALLOW_INDEXING=false`, robots.txt blocks all crawlers, every page carries `noindex`, and the sitemap is empty. Some link-preview services that respect robots.txt (e.g. LinkedIn) may not show previews until indexing is switched on; WhatsApp previews normally still work.

---

## 8. Moving to espanoria.com (Phase 2)

No code changes are needed.

1. In Vercel: Project → **Settings → Domains** → add `espanoria.com` and `www.espanoria.com`. Choose `espanoria.com` as the primary and let `www` redirect to it.
2. At your domain registrar, add the DNS records Vercel shows (typically an `A` record for `espanoria.com` and a `CNAME` for `www`). Wait until Vercel shows both as **Valid** (HTTPS certificates are issued automatically).
3. In Settings → Environment Variables, change:
   - `NEXT_PUBLIC_SITE_URL` → `https://espanoria.com`
   - `NEXT_PUBLIC_ALLOW_INDEXING` stays `true`
4. **Redeploy** the latest production deployment.
5. Verify `https://espanoria.com/robots.txt` now shows `Allow: /` and a `Sitemap:` line, and `https://espanoria.com/sitemap.xml` lists all pages in all 13 languages.
6. Recommended: in Vercel → Domains, redirect the old `<your-project>.vercel.app` address to `espanoria.com` (or leave it — every page's canonical URL already points to espanoria.com).
7. Register the site in **Google Search Console** (Domain property for `espanoria.com`, verified by DNS) and submit `https://espanoria.com/sitemap.xml`. Optionally do the same in **Bing Webmaster Tools**. If you verify with an HTML meta tag instead, paste the code into `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` and redeploy.

**Hosting somewhere other than Vercel** (any Node.js host, a VPS, a `.in` domain…): run `npm ci && npm run build`, then `npm start` (set `PORT` if needed) behind HTTPS, with the same environment variables. Nothing in the code depends on Vercel. Put a reverse proxy (nginx, Caddy…) in front rather than exposing `npm start` directly.

---

## 9. SEO: how the site is set up, and what helps it grow

Built in:
- **How the name is spelled.** Visitors see the name with its tilde, **Españoria** (logo, headings, body text, footer, WhatsApp messages, the phone app name). What search engines read uses the plain spelling parents type, **Espanoria**: page titles, meta descriptions, keywords, the structured-data `name`, `og:site_name`, image alt text and the web address. The structured data also lists "Españoria Learning", "Españoria" and "Espanoria" as other names. Keep to this when you add pages: write "Españoria" in wording people read, and leave `brand.name` ("Espanoria Learning") in titles and SEO fields (decided by the owner on 2026-12-21). The one exception is the home page: its title and description carry both spellings ("Españoria Learning (Espanoria)…"), because Google treats ñ and n as different words and the owner wants "Españoria", "Españoria Learning", "Espanoria" and "Espanoria Learning" all to find the site (owner, 2026-12-21).
- **Google Tag Manager** (`GTM-THG8TSBX`, added at the owner's request on 2026-12-21) loads on every page of the indexed production site only (`src/components/layout/google-tag-manager.tsx`). The container runs Google Analytics 4. The Content Security Policy in `next.config.ts` allows Google's tag and analytics domains, and the privacy notice says the site uses Google Analytics and its cookies. If you add ad or other tags to the container, update the privacy notice and the policy too.
- Unique title, description and keywords for every page in every language; canonical URLs; correct `lang`/`dir` on each language version
- `hreflang` links between the 13 language versions of each page (in the page head and in the sitemap), with English as the default
- Open Graph and Twitter cards with a branded share image for each page
- JSON-LD structured data: EducationalOrganization, WebSite, Person (About, with her DELE credentials and photo), Course with price offers (camps and classes; the prices come from `facts.ts`, so they always match the page), FAQPage and BreadcrumbList. Google no longer shows FAQ or Course rich results (it retired them in 2025–2026), but the markup is still valid and helps other search tools and AI assistants understand the site.
- `/llms.txt`: a short plain-text summary of the site for AI assistants, generated from the same content and `facts.ts` (served only while indexing is on)
- `sitemap.xml`, `robots.txt` and a web manifest, all driven by the two environment variables
- Fast, mostly static pages and self-hosted fonts (good for Core Web Vitals). The scroll animations (GSAP) load only after the page has appeared, so they never delay the first paint; the Indian-script fonts use `font-display: optional`, so a late-arriving font can never make the page jump (layout shift 0 on every language).
- Accessible markup (tested with axe — no violations), which search engines also reward
- **Author and review date on the guide, camp and online-class pages.** Each of these pages shows who wrote it (Astha, linked to the About page) and when its facts were last checked, plus a link to share the page on WhatsApp. The date comes from `src/content/page-dates.ts` and also feeds the sitemap's `lastmod` and a `WebPage` entry in the structured data. **Update a page's date whenever you re-check or change it** (a wrong date is worse than none).
- **Ready-made WhatsApp messages.** Every "chat on WhatsApp" link opens the chat with a message already typed (nothing is sent until the visitor presses send), so nobody faces an empty box. On the camp, online-class and guide pages the message names the page ("...would like to know more about the Spanish Winter Camp."). The message is in English on purpose, because Astha teaches in English and Hindi, and the visitor can edit it. The wording and the page list live in `src/lib/enquiry.ts`; add a line there when you add a page.
- **IndexNow.** The file `public/<32 characters>.txt` proves to search engines that support IndexNow (Bing, Yandex, Seznam, Naver) that the site is yours. After a deployment run `npm run indexnow -- https://your-site-address` to tell them about every page in the sitemap (`--dry` only lists what would be sent). Google does not use IndexNow; for Google, rely on the sitemap in Search Console.
- **Six search-focused guide pages** (each in all 13 languages, listed in the sitemap, the footer, the home page and `/llms.txt`): `/ib-spanish-classes`, `/igcse-spanish-classes`, `/icse-spanish-classes`, `/cbse-spanish-classes`, `/dele-exam-preparation` and `/spanish-classes-for-kids`. Parents search for the exam ("IB Spanish tutor", "IGCSE Spanish classes online", "ICSE Spanish", "CBSE Spanish third language", "DELE preparation"), not for the teacher, so each page explains the course in plain words, answers the questions parents actually ask, cites the exam board's own documents (`src/content/references.ts`) and links to the class details and the Contact page. The text lives in `src/content/landing-pages.ts`; fees, ages, levels and trial wording are reused from `facts.ts` and the existing pages, so nothing can disagree with them.
- **Pages for what parents search** (added 2026-12-21, all 13 languages, same template as the curriculum pages): `/online-spanish-tutor` ("Spanish tutor online"), `/spanish-classes-for-beginners` ("Spanish classes for beginners") and `/spanish-class-fees` ("Spanish course fees"). Their fees and class details come from `facts.ts` and the Online Classes page, so they stay in step. There are deliberately no near-copy pages per city (Delhi, Mumbai, Bengaluru and so on): Google treats those as doorway pages, and the classes are online anyway. "Near me" searches depend on a Google Business Profile, which the owner sets up.
- **Search phrases on existing pages** (2026-12-22, all 13 languages): titles, headings and text use the words parents type, from Google's suggestions for India: "Gurgaon" before "Gurugram" (parents type Gurgaon far more), "tuition" next to "classes" on the IB, IGCSE and ICSE pages, "course" and "tutor" on the Gurgaon page, and "offline" for the in-person camps. The footer links use the full phrases ("IB Spanish classes", "Spanish classes in Gurgaon") because they appear on every page. Regular classes are online only, so no page claims offline regular classes.
- **Home page links to every course page** (2026-12-22): a second block under "Spanish for your child's exam" links the Gurgaon, tutor, beginners and fees pages. On Dec 18 Google had indexed only 5 English pages (home, IGCSE, DELE, kids, summer camp); links from the home page, which Google crawls most, help it find the rest.
- **Technical SEO** (2026-12-22): Vercel's other addresses for the same deployment (preview and team aliases) send `X-Robots-Tag: noindex`, so only the site's own address (the host in `NEXT_PUBLIC_SITE_URL`) can be indexed; if a custom domain is added later, set `NEXT_PUBLIC_SITE_URL` to it and the vercel.app address drops out on its own. The sitemap lists all English pages first, then each other language. Prices in the structured data are marked `category: Paid`. Robots, canonical links, hreflang, the googlebot snippet settings and IndexNow were already in place.
- **A local page for Gurugram** (`/spanish-classes-gurugram`, in all 13 languages): for searches such as "Spanish classes Gurgaon". It says that Astha teaches Spanish in Gurugram (confirmed by the owner on 2026-12-21), that regular classes are live online, and that the camps run in person and online, without naming a venue. When the in-person camp venue is decided, add it there and to the camp pages. The organisation's structured data lists Gurugram as an area served, next to India.
- **Claims about which curricula Astha teaches** (owner's rule, 2026-12-23): the footer link to the CBSE guide reads "Spanish classes for IB, CBSE, IGCSE, ICSE and OxfordAQA", so naming those boards together is approved. Never say or suggest that she is stronger in one of them than in the others, and do not promise exam results. The CBSE page itself explains CBSE's rules and offers general live online Spanish classes. Ask the owner before adding or changing any other claim about which curricula she teaches.
- **The ICSE page is year-specific.** CISCE publishes a separate syllabus booklet for each examination year, and its Spanish syllabus changed between the Year 2027 and Year 2028 booklets, so the page describes both and tells parents to ask their school which year applies. It was written from copies of the CISCE documents hosted on other websites (CISCE's own site refused access from the research environment), and the Year 2028 text rests on a single copy. When CISCE publishes the Year 2029 booklet, or if the Year 2028 text is corrected, re-read the original on the CISCE website and update the "Year 2027" and "Year 2028" cards, the two FAQ answers that compare them, and the three references (`cisceRegs2027`, `cisceSpanish2027`, `cisceSpanish2028`).

What actually moves rankings (honest advice):
1. **Indexing is on** (see §7). Google cannot rank a `noindex` site, so keep `NEXT_PUBLIC_ALLOW_INDEXING=true` in Production.
2. **Google Business Profile, if you are eligible.** Google's rules say a Business Profile is for businesses that meet customers in person, so an online-only teacher may not qualify (the in-person camp may make you eligible once its venue is confirmed). Check Google's current rules before applying and never use a false address. The step-by-step plan, with copy to paste for every profile, is in [`docs/growth-playbook.md`](docs/growth-playbook.md).
3. **Link to the site** from your LinkedIn profile, WhatsApp Business profile, and — when they launch — your YouTube and Instagram.
4. **Add real content over time**: genuine testimonials (with written permission), photos from camps (with parental consent), and when you start them, short articles or videos.
5. **Register with Google Search Console and Bing Webmaster Tools** (free, needs Astha's Google account) and submit `/sitemap.xml`. It shows which searches bring people, and lets Google know about new pages sooner. The Google code is already in `src/content/search-engines.ts`; put a Bing code there (or in `BING_SITE_VERIFICATION`) and redeploy.
6. **Buy the custom domain early.** `*.vercel.app` is a shared domain with little authority of its own, and every search ranking built on it has to be rebuilt after a move (301 redirects keep most of it). When the domain is bought, follow §8 and keep the old address redirecting for at least a year.
7. If the business is based in a particular city (e.g. Gurugram), add it to the page keywords and to the camp location text — local searches matter.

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
- **Children's data**: the site has no forms and collects no personal data. The privacy notice explains how details sent by email, phone or WhatsApp are used, and asks a parent or guardian to get in touch for anyone under 18. Have the privacy notice reviewed professionally as the Digital Personal Data Protection Rules come into force.
- **Testimonials**: add only real ones, with written consent, and do not publish results claims unless they are documented and current.
- **Re-check these date-sensitive facts each year** (in `src/content/home.ts`): Spanish speaker numbers (Instituto Cervantes publishes a new yearbook each October), the Nobel Prize count, university admission recommendations, the India–Spain figures, and exam-board syllabuses (the IB's new Language B and ab initio courses start in August 2027). The guide pages quote the current IB (2018 Language B and ab initio guides, 2020 MYP guide), Cambridge 0530, OxfordAQA 9269, CISCE ICSE (Year 2027 and Year 2028) and CBSE (circular Acad-49/2026 of 10 July 2026 on the three-language scheme, the Spanish Code 096 syllabus and the Secondary Curriculum introduction, 2026-27 editions) documents; review `landing-pages.ts` whenever a board publishes a new one (CBSE is still adjusting the three-language rules, so re-read its circulars every term), and do not add exam timings, centre details or past-paper claims that are not in an official document.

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
    │   ├── home/           # home-page sections
    │   ├── layout/         # page shell, Header, menus, language list, theme switch, Footer…
    │   ├── pages/          # one component per page, shared by every language
    │   ├── sections/       # shared sections (cards, FAQ, CTA, facts, schedule…)
    │   ├── seo/            # JSON-LD
    │   ├── templates/      # CampPage (shared by both camps)
    │   └── ui/             # buttons, icons, containers, headings, rich text
    ├── content/            # ALL editable wording, in English (see §2)
    ├── i18n/               # languages, translation files, translation lookup
    └── lib/                # site config (env vars), SEO, structured data, fonts
```

### Technical notes
- **Design tokens** are in `src/app/globals.css`. The brand palette is navy, terracotta, gold and cream, plus colours of the Spanish-speaking world: saffron, coral, bougainvillea pink, lavender and Mediterranean teal. The semantic colours (`paper`, `card`, `heading`, `ink`, `accent`, …) have a light and a dark value, which is how dark mode works. Text/background pairs meet WCAG AA contrast in both modes.
- **Gradients and motion** are defined once in `globals.css`: brand and programme gradients (`--gradient-*`), the drifting colour lights (`Glow` component), gradient buttons (`.btn-*`), lifting cards with a multicolour border (`.card-premium`) and six accent colours that card grids take in turn (`.accent-cycle`). Every animation is switched off for visitors who ask their device for reduced motion, and the drifting lights only move on tablets and larger screens.
- **Dark mode** follows the device setting. The header switch stores the visitor's choice in their browser (`localStorage`, key `espanoria-theme`); a tiny inline script applies it before the page paints.
- **Languages**: two root layouts — `(en)` for English and `[locale]` for the rest (all pre-built; unknown prefixes return 404). Each Indian script has its own Noto font from Google Fonts, served from this website and downloaded only on pages in that script. Urdu's Noto Nastaliq Urdu is set up in `globals.css` (limited to Arabic-script letters and placed ahead of the Latin fonts), because the automatic Times New Roman/Arial stand-ins that `next/font` adds for the Latin fonts contain Arabic letters on Windows and macOS.
- **ESLint 9** is used because the plugins bundled with `eslint-config-next` 16.5 support ESLint up to 9.
- **Keep Next.js up to date.** In December 2026 `next build` on Next.js 16.4.0 began stopping with an error, because the public advisory database lists critical security issues (including remote code execution) for Next.js 16.0 to 16.4.x. The site was moved to Next.js 16.5.1 (a patch-level upgrade, `npm install --save-exact next@16.5.1 eslint-config-next@16.5.1`). Run `npm audit --omit=dev` before each release: it must report 0 vulnerabilities for the code visitors load. If a build ever stops with a security error again, read the advisory it names (the error text points to the registry), upgrade `next` with plain `npm install`, rerun the tests, then deploy.
- `npm audit` (without `--omit=dev`) still lists advisories in development tooling only (the TypeScript-ESLint plugins, `minimatch`, `cross-spawn` on Windows, and `zod` inside the Next.js ESLint plugin). They are not part of the website that visitors load, and fixing them means upgrading ESLint tooling, which was left alone on purpose.
- `next build` uses Turbopack (the Next.js 16 default). Building with `--webpack` would need a PostCSS config for Tailwind.
