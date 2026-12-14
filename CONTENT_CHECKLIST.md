# What we still need before launch

The site is fully built and working with placeholder content. Everything below is something only you can
provide or decide. Each item names the file it goes into.

**Priority:** 🔴 needed before launch · 🟡 strongly recommended · ⚪ nice to have

---

## 1. Brand & domain

- [x] **Studio / company name:** *"VSCodesLabs"*, monogram "V/S". → `site.ts` (`name`, `monogram`)
- [ ] 🔴 **Domain name** (e.g. `yourstudio.com` / `.in`). → `NEXT_PUBLIC_SITE_URL` env variable
- [ ] 🟡 **Logo** as SVG (plus a square version for the favicon). → `components/layout/logo.tsx`, `app/icon.svg`
- [ ] ⚪ **Brand colour**, if you have one. Default is blue `#2f54eb`. → `app/globals.css`
- [ ] ⚪ **Tagline / headline** you're happy with. → `site.ts`, `components/sections/hero.tsx`

## 2. Contact details

- [x] **Business email**: vscodeslabs@gmail.com. → `site.ts` (`email`)
  - [ ] ⚪ Switch to an address on your own domain once you have one
- [x] **WhatsApp number**: Vedant's (+91 91735 08734), which turns on the floating chat button. → `site.ts`
  (`whatsapp`, and optionally edit `whatsappMessage`)
- [x] **Phone numbers**: Shantanu +91 91048 39400, Vedant +91 91735 08734, listed by name. → `phone` in `team.ts`
- [ ] 🟡 **City / location** to display. → `site.ts`
- [ ] 🟡 **Company profiles:** LinkedIn, GitHub, Instagram, Upwork/Fiverr/Clutch if you use them. → `site.ts`
- [ ] 🟡 **Budget ranges and currency** for the contact form (currently in ₹). → `site.ts` (`budgets`)
- [ ] ⚪ **Reply time** promise (currently "within one working day"). → `site.ts`

## 3. The partners (Shantanu & Vedant)

Each partner has a card on the home and About pages and a full profile page at `/team/<name>`.
These are what make clients trust you, so they matter as much as the projects.
For **each** partner → `src/data/team.ts`, photos in `public/images/team/`:

- [ ] 🔴 **Portrait**, 4:5 portrait orientation, at least 1000×1250, face in the upper third
  - [x] Shantanu: the beach photo (also cropped to a round avatar)
  - [x] Vedant: the photo on the scooter in daylight (also cropped to a round avatar). Swap it for a more formal
    portrait later if you prefer
- [ ] 🔴 **Title / role**: currently "Co-founder · Product" (Shantanu) and "Co-founder · Delivery & Data" (Vedant).
  Confirm or change
- [ ] 🔴 **Headline, short bio and your story** (2–3 short first-person paragraphs). The old "full-stack engineer"
  placeholders are gone; what's there now are neutral drafts written only from your real roles (product management
  for Shantanu; Data Analyst at Inkey IT Solutions and co-founder of the studio for Vedant). Replace them with your
  own words, or approve them
- [ ] 🟡 **Focus areas** (three tags under your name): currently "Product management · Scope & planning · Client
  delivery" and "Data analysis · Delivery" (Vedant has room for a third). Confirm or change
- [ ] 🔴 **Technologies** you use most (the "Technologies" group is empty right now)
- [x] **Career history**: both partners' real roles, graduation and projects are in, plotted on each profile and
  in the About page's "Our journey" chart. → `career` in `src/data/team.ts`
  - [ ] ⚪ **University and branch** for each B.Tech (e.g. "B.Tech, Computer Engineering · XYZ University"),
    so the graduation entry names where you studied
  - [x] Vedant's real timeline: Data Analyst at Inkey IT Solutions (Jan 2025 – present), B.Tech (2025), and
    Co-founder · VSCodesLabs (2025 – present) with every studio project
  - [x] Shantanu's Co-founder · VSCodesLabs entry (2025 – present, the year Vedant's entry gives) with every
    studio project. Both partners' studio projects sit under VSCodesLabs, not under GNWebSoft or Inkey IT Solutions
  - [ ] ⚪ Anything else worth adding: internships, certifications (with a verification link), freelance work
  - [x] Shantanu's timeline photos (beside his current role)
  - [x] Vedant's timeline photos (beside his Co-founder entry: the terrace and the outdoor celebration)
  - [ ] ⚪ Optional short captions for both of you under the timeline photos (e.g. "Weekend ride")
- [ ] 🟡 **Years of experience** (shown as "N+ years experience"). Shantanu's career history starts in 2024 and
  Vedant's in January 2025, so check what's accurate for each of you before setting it
- [ ] 🟡 **LinkedIn and GitHub URLs**, plus a direct email if you want one
- [ ] 🟡 **City**, and the **languages** you speak with clients (e.g. English, Hindi, Gujarati)
- [x] **Which projects each of you worked on**: both of you on all five, matching your career history.
  → `team` in `src/data/projects.ts`
- [ ] ⚪ **A personal quote**: one line on how you work with clients
- [ ] ⚪ **The studio story** for the About page: how you met, when you started, why clients pick you

When you run `npm run dev`, dashed "To do" notes show where content is missing. They never appear on the live site.

## 4. Projects

For **every** project → `projects.ts`, screenshots in `public/images/projects/`:

- [ ] 🔴 **Client permission** to show the name, logo and screenshots
- [ ] 🔴 **Tech stack actually used** (the "Built with" section stays hidden until filled)
- [ ] 🔴 **Check the features listed.** They're written from your one-line descriptions, so fix anything inaccurate
- [ ] 🟡 **3–5 screenshots**, 1600×1000 (desktop) plus 1–3 mobile (780×1688); blur any real customer data.
  The first is `cover.image`; the rest go in `gallery` (see the README). Apparel 60: done, from the live store
- [ ] 🟡 **Year** and **your exact role** (design? backend? hosting? maintenance?)
- [ ] 🟡 **Results, with numbers if possible**: orders processed, businesses onboarded, hours saved, uptime, page speed
- [ ] 🟡 **A client quote** (name, title, company, 1–2 sentences, with permission). Add it to `src/data/testimonials.ts`.
  The testimonials section appears automatically on the home page, the About page and that project's case study.

Project-specific questions:

| Project | What's missing |
| --- | --- |
| **Apparel 60** | Stack, launch year, payment gateway used, anything notable you built (size guides, COD, coupons, admin features) |
| **AMS** (slug `appointment-saas`) | Named, written up from the December 2026 sales kit, with its film and visuals. Still missing: the tech stack; a public link once it has its own domain and paid hosting (the current demo isn't ready to link); how many salons use it, once pilots start |
| **Diamond Polymer** | 🔴 Permission to name the client; is it web, desktop or mobile; modules beyond inventory → production → shipments (billing? GST invoices? reports?) |
| **MV Bot** | 🔴 **What it does and for whom**; where it runs (website, WhatsApp, Telegram…); what AI/model it uses; what "MV" stands for; demo link if possible |
| **WissensTecknik** (website concept) | Written up from its repo (`vedant-chauhan/Demo_WissensTecknik`) and live demo, with screenshots; not featured on the home page; both partners worked on it. If it becomes a real client site, the client's name, live domain and real results, then it can be featured |

- [ ] 🟡 **Other projects.** You mentioned many other live projects with various tools. List them
  (name · type · one line · link if public) and they'll appear under "Beyond the case studies".
  → `otherWork` in `projects.ts`

## 5. Services & business policies

- [ ] 🔴 **Tech stack you actually use.** The current list is a starter guess. → `company.ts` (`techStack`)
- [ ] 🟡 **Numbers in "Why clients work with us"** (currently 4+ products, 6 services, 2 partners, <24h reply).
  Swap in stronger *true* numbers when you have them: years in business, projects delivered, clients served. → `company.ts` (`stats`)
- [ ] 🟡 **Confirm the six services** and their deliverables (remove anything you don't want to sell). → `services.ts`
- [ ] 🟡 **Hire page terms**: the three ways to work together (fixed-scope project, monthly retainer, maintenance)
  and the "what happens next" steps (reply, discovery call, proposal, kick-off). Remove or reword anything you
  don't offer. → `src/data/hire.ts`
- [ ] 🟡 **FAQ answers.** These are policy statements (code ownership, timelines, maintenance), so confirm each is true for you. → `company.ts` (`faqs`)
- [ ] ⚪ **Pricing**: starting prices or packages (e.g. "Websites from ₹X", "Maintenance from ₹Y/month") if you want to show them
- [ ] ⚪ **Maintenance plan tiers**, if you offer fixed monthly plans

## 6. Accounts & setup (one-time)

Step-by-step instructions for everything below: [`docs/launch-guide.md`](./docs/launch-guide.md).

For now you've chosen to keep the code **only on your PC**: there's no GitHub copy and nothing is deployed. The
items below are for when you decide to launch.

- [ ] 🔴 **GitHub repository** (private), needed before Vercel can build the site. Step 1 of the launch guide
- [ ] 🔴 **Hosting: Vercel Pro** (chosen for launch). Vercel's free Hobby plan is for personal, non-commercial use
  only, so a business site needs Pro. Sign up, import the repo, add the environment variables
- [ ] 🔴 **Domain**: you own one. Tell us the name and registrar, then connect it in Vercel and set
  `NEXT_PUBLIC_SITE_URL`
- [ ] 🔴 **Resend account** + verified domain + API key, so the contact form can email you
- [ ] 🔴 **Domain DNS access** at your registrar (GoDaddy, Hostinger, Namecheap, etc.)
- [ ] 🟡 **Google Search Console**: verify the domain and submit the sitemap
- [ ] 🟡 **Analytics: Vercel Web Analytics** (chosen; cookie-free). The code is in; switch it on in the Vercel
  project under *Analytics → Enable*
- [ ] ⚪ **Google Business Profile**, if you want to show up in local searches

## 7. Legal

- [x] **Privacy policy page** at `/privacy`, written for India's DPDP Act with a GDPR note, linked from the footer
  and every contact form. → `src/data/privacy.ts`
  - [ ] 🔴 **Retention period**: the policy says enquiries that don't lead to work are deleted within 12 months.
    Confirm or change it
  - [ ] 🟡 **Name your email provider** in "Who we share it with" (e.g. Google Workspace or Zoho Mail). Vercel
    (hosting and analytics) and Resend are already named
  - [ ] 🟡 **Check the commitments are true for you**: only the two partners read enquiries, no selling or
    marketing use, no cookies, cookie-free Vercel Web Analytics only (update the policy if you add other tools)
  - [ ] 🟡 **Have it reviewed** by a lawyer or compliance adviser before launch
  - [ ] ⚪ Registered business name and address, if you have them
- [ ] ⚪ **Terms of service / engagement terms**, if you want them public
- [ ] ⚪ **Registered business details** (GSTIN, legal entity name) for the footer and the privacy policy, if applicable

---

## Optional additions we can build next

Tell us which of these you want:

- **Book a call** button with Calendly / Cal.com embedded on the contact page
- **Blog / insights** section for SEO
- **Pricing** page or packages
- **Hindi / Gujarati** language versions
