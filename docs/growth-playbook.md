# Growth playbook: getting Espanoria found, the honest way

The website is technically ready: every page is fast, accessible, translated into 12 languages, listed in a sitemap and described to search engines. What it does not have yet is **other people vouching for it**. Search engines (and parents) trust a site when real people link to it, mention it and review it. Everything below is something only you (or Astha) can do, because it needs your accounts, your phone number or your students' permission. Each step has the exact words to paste.

**Rules that keep this safe for the business**

- Never buy followers, reviews, "downloads", links or traffic, and never write reviews yourself. Platforms detect it, and a parent who finds out will not come back.
- Never name Astha's current school anywhere (profiles, posts, replies).
- Never copy another tutor's or school's text. Write in your own words (the website text is yours to reuse).
- Use the same business name, phone number, email and website address everywhere (this consistency is itself a ranking signal).

**What to expect.** A new site on a shared `*.vercel.app` address usually takes days to a few weeks to appear in Google and months to rank for competitive searches such as "IB Spanish tutor". The biggest single boost is your own **custom domain** (see step 8). Searches for your own name ("Espanoria Learning", "Astha Sachdeva Spanish") are the first ones you can win.

---

## Launch day: texts to copy and paste

The website address below is today's. When you move to your own domain, replace it everywhere (and see the last section).

**WhatsApp message to people who know Astha (send personally, or to groups you belong to, never to strangers):**

> Hello! I have launched the website for Espanoria Learning: live online Spanish classes for IB, IGCSE, OxfordAQA and ICSE students, taught for real understanding instead of rote learning, and a free trial class to start. Have a look at https://espanoria.vercel.app. If you know a parent or student who might like it, please share it with them. Thank you! – Astha

**The same in Hindi** (ask a Hindi-speaking friend to read it once before sending):

> नमस्ते! मैंने Espanoria Learning की वेबसाइट शुरू की है: IB, IGCSE, OxfordAQA और ICSE के विद्यार्थियों के लिए लाइव ऑनलाइन स्पैनिश क्लासेस, जो रटने पर नहीं, समझने पर आधारित हैं, और शुरुआत एक मुफ़्त ट्रायल क्लास से होती है। वेबसाइट देखिए: https://espanoria.vercel.app। अगर आपके किसी परिचित को यह उपयोगी लगे तो कृपया उन्हें भेज दीजिए। धन्यवाद! – आस्था

**LinkedIn post:**

> I am happy to share the launch of Espanoria Learning: live online Spanish classes for students of IB, Cambridge IGCSE, OxfordAQA and ICSE schools in India.
>
> Many students memorise Spanish for a test and forget it. We teach how Spanish really works (its sounds, patterns and structure) so that it lasts.
>
> What you will find: one-to-one and small-group classes from A1 to B2, a free trial class, DELE exam preparation, plain-English guides to each course, and a website in English and 12 Indian languages.
>
> https://espanoria.vercel.app
>
> If you are a teacher, coordinator or parent who knows a student who would like to try Spanish, a share would mean a lot.
>
> #Spanish #LanguageLearning #IBDiploma #IGCSE #ICSE #DELE #India

**Instagram or Facebook (caption), with the link in the bio:**

> Español that stays in your memoria. Espanoria Learning is live! Live online Spanish classes for IB, IGCSE, OxfordAQA and ICSE students in India, taught for understanding, not rote learning. Free trial class to start. Link in bio. #LearnSpanish #IBSpanish #IGCSESpanish #ICSESpanish #DELE #SpanishForKids

**Profile text (for directories and social bios):**

- Short (about 140 characters): `Live online Spanish classes and holiday camps for IB, IGCSE, OxfordAQA and ICSE students in India. Taught by Astha Sachdeva (DELE C1).`
- Longer: `Espanoria Learning teaches Spanish for real understanding, not rote memorisation. Live online classes, one-to-one or in small groups, from A1 to B2, for students of IB, Cambridge IGCSE, OxfordAQA and ICSE schools in India, with a free trial class first. Astha Sachdeva holds the DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed. The website is in English and 12 Indian languages.`

Keep to what the website says: no "best", "number one" or "guaranteed", no prices in messages (the website has the current ones), no school name, and no claim of being connected to the IB, Cambridge, OxfordAQA, CISCE or Instituto Cervantes.

**A simple first two weeks**

1. **Day 1:** Search Console (verify, submit the sitemap), Bing (import from Search Console), LinkedIn headline and About, WhatsApp Business profile.
2. **Day 2:** send the WhatsApp message personally to 20 to 30 people who know Astha, and ask them to forward it to any parent who might like it.
3. **Day 3:** the LinkedIn post, then the Instagram or Facebook page with the link in the bio.
4. **Days 4 to 7:** two or three marketplace profiles (step 5). In parent or teacher groups you already belong to, answer questions helpfully and link the matching guide page only when it answers the question.
5. **Days 8 to 14:** after the first trial classes, ask families (only if they are happy) for honest feedback. Publish a testimonial only with written permission. Check Search Console, **Pages** and **Performance**.

---

## Week 1 (in this order)

### 1. Google Search Console (15 minutes, free)

This is how you tell Google the site exists and see what people search for.

1. Go to Search Console and add a **URL-prefix** property with your site address (a `vercel.app` address cannot be verified by DNS).
2. Choose the **HTML tag** method. Copy only the code inside `content="..."`.
3. Put that code in `src/content/search-engines.ts` (or, in Vercel, under Settings, then Environment Variables, as `GOOGLE_SITE_VERIFICATION` for Production; a value there wins). Redeploy, then press Verify. The first code is already in that file.
4. In Search Console open **Sitemaps** and submit `sitemap.xml`.
5. Open **URL Inspection**, paste each of these pages and press **Request indexing**: the home page, `/ib-spanish-classes`, `/igcse-spanish-classes`, `/icse-spanish-classes`, `/dele-exam-preparation`, `/online-spanish-classes`.

### 2. Bing Webmaster Tools (10 minutes, free)

Bing also feeds DuckDuckGo, Yahoo and ChatGPT's web search. Sign in, choose **Import from Google Search Console** (easiest), then submit the sitemap. The site already tells Bing about new pages automatically through IndexNow (see "Every time you change the site" below).

### 3. LinkedIn (20 minutes)

Astha's profile is the most trusted page that mentions the business.

- **Contact info:** add the website address.
- **Featured:** add the home page and the exam page that matches most parents (for example `/ib-spanish-classes`).
- **Headline (copy):** `Spanish teacher (DELE C1) · Founder, Espanoria Learning · Live online Spanish classes for IB, IGCSE and ICSE students`
- **About (copy):**

> I teach Spanish to school students across India, live online and in small camps. I hold the DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed., and I have taught Spanish for 5+ years, including full-time at an IB school. My classes are one-to-one or in small groups of up to 6, built around understanding how Spanish works instead of rote learning, and planned around the skills the IB, Cambridge IGCSE, OxfordAQA and ICSE assess. I run Espanoria Learning, where parents can book a free trial class first.

Do not name your current school.

### 4. WhatsApp Business (30 minutes)

Most enquiries in India start on WhatsApp, so make that first message good.

- **Business description (copy):** `Live online Spanish classes and Spanish summer and winter camps for school students. Taught by Astha Sachdeva (DELE C1). Free trial class.`
- **Website:** your site address.
- **Greeting message (copy):** `Hola! Thank you for contacting Espanoria Learning. Please tell us your child's class, board (IB / IGCSE / ICSE / OxfordAQA) and any Spanish they already know, and we will suggest the right way to start. A free trial class comes first, with no obligation.`
- **Away message (copy):** `Thank you for your message. We will reply as soon as we can. You can also read the details at our website.`
- **Catalogue:** one item each for Online classes, Summer Camp and Winter Camp. Copy the fees exactly from the website (they are the only fees to quote), and say they include taxes.

### 5. Marketplace profiles (1 to 2 hours, optional but effective)

Tutor marketplaces (for example Superprof and UrbanPro) rank well in Google for searches like "Spanish tutor in <city>", and their profile pages are a legitimate way to be found. Create an honest profile on two or three of them, with the **same name, phone and website**, a real photo, and your own wording (do not paste identical text on every site). Add the website address to each profile. Read each platform's rules before listing prices.

### 6. Google Business Profile (check eligibility first)

Google's rules say a Business Profile is for businesses that meet customers **in person**, so an online-only teacher may not qualify. Once the in-person camp venue is confirmed you may be eligible, as a service-area business. Check Google's current eligibility page before applying, and never use a false address. If you are not eligible, skip this step; steps 1 to 5 matter more.

---

## Reviews and testimonials (the biggest trust signal you do not have yet)

Parents trust other parents. The website has no testimonials because none have been collected with permission, and none may be invented.

1. After a class block or camp, ask parents who were happy to share a few honest words, **with written permission** to publish them (WhatsApp is fine).
2. **Message (copy):** `Thank you for trusting us with <child's first name>'s Spanish. If you were happy with the classes, would you share a few honest words about your experience? You are welcome to say anything, good or not so good. If we may also show your words on our website, please reply "Yes, you may publish my words" and tell us how you would like your name shown.`
3. Never offer a discount or gift in exchange for a review, and ask every parent, not only the happy ones.
4. Send happy parents to the **same** place each time (a Google or marketplace profile), so reviews accumulate in one spot.
5. Send the permission-approved words to whoever maintains the site, who can add them to the pages.

## Links and mentions you can earn honestly

A checked list of places to be listed, with what each one says about cost and how to join, is in [link-opportunities.md](link-opportunities.md).

- **Share the guides.** Every guide page has a "Share on WhatsApp" link. Parents' groups for IB, IGCSE and ICSE families are where these questions are asked; share a guide when it answers a question someone actually asked, never as spam.
- **Teachers and coordinators.** IB coordinators and language heads are asked the "which course/level?" questions every year. A short, polite message offering the relevant guide, with no obligation, is fine:
  `Hello <name>, I am Astha Sachdeva, a Spanish teacher. I wrote a plain-English guide to <IB / IGCSE / ICSE> Spanish based on the board's own documents, in case it helps families at your school: <page address>. No obligation at all, and I would be glad to correct anything that is out of date.`
- **Local and education press, blogs and school newsletters.** A truthful angle: "a Spanish teacher explains the ICSE Spanish syllabus change, from CISCE's own booklets" or "how to choose between IB Spanish ab initio and Spanish B". Offer an interview or a short guest note.
- **Instituto Cervantes and Spanish-language communities** in your city, if you attend their events: a real relationship beats a cold link request.
- **YouTube and Instagram** (listed as "coming soon" on the site): short answers to one parent question each. Put the website address in the bio and under every video.

## What to write next (each needs checking against official documents)

These are the questions parents search for. Ask for one at a time, and each page will be written only from official sources, like the exam guides:

1. Whether the IB's new Language B and ab initio courses (announced for first teaching in August 2027) affect your child, **once the IB's own page can be read and quoted** (the IB site refused automated access when this was attempted, so it was left out rather than guessed).
2. IGCSE Spanish 0530 versus OxfordAQA 9269: a deeper side-by-side.
3. Preparing for the DELE A2 and B1 in India: how registration works for a minor (from Instituto Cervantes' pages).
4. A parents' guide to the first month of Spanish classes (from Astha's own experience, in her words).
5. Study habits for languages (from published research, cited like the home page).

## Every time you change the site

1. Update the date for the changed page in `src/content/page-dates.ts` (it feeds the "Last reviewed" line, the sitemap and the structured data).
2. After the deployment, run `npm run indexnow -- <your site address>` (or ask Claude to). It tells Bing, Yandex and other IndexNow search engines about every page. Google ignores it; for Google, rely on the sitemap.
3. Re-check the exam-board pages once a term: IB (new Language B and ab initio from August 2027), CISCE (Year 2029 booklet), Cambridge, OxfordAQA, Instituto Cervantes.

## Measuring progress (10 minutes a week)

In Search Console, look at **Performance**: *impressions* (how often the site appears), *clicks*, the *queries* and *pages* lists. In the first weeks the first thing to appear will be searches for your own name. Do not worry about position numbers early; watch whether impressions grow month on month. **Pages** and **Indexing** show which pages Google has taken in and why others have not.

## When you buy the custom domain (the biggest boost)

**Buy it early.** Every link, profile and mention you collect on the `vercel.app` address has to be moved later, and a redirect keeps most, not all, of its value. On 18 December 2026 Vercel's price list showed `espanoria.com` available at about US$12 a year (also `espanorialearning.com` and `learnespanoria.com` at the same price; `.in` and `.co.in` versions of both names were not available there). Check the price again before buying. Any registrar works; buying through Vercel makes the connection automatic.

1. Buy a domain you will keep for years (for example the brand name). Add it to the Vercel project.
2. In Vercel set `NEXT_PUBLIC_SITE_URL` to the new address (and keep `NEXT_PUBLIC_ALLOW_INDEXING=true`), then redeploy.
3. Make the old `vercel.app` address redirect (301) to the new one, and keep it for at least a year.
4. Add the new address as a new Search Console property, submit the sitemap, and use **Change of address** from the old property.
5. Run IndexNow for the new address, and update every profile in this playbook with the new website address.
