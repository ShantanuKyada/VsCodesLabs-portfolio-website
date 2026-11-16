import type { PolicySection } from "@/types/content";
import { site } from "./site";
import { team } from "./team";

const partners = team.map((member) => member.name).join(" and ");

/**
 * The privacy policy shown at /privacy, written for India's Digital Personal Data Protection Act, 2023
 * (DPDP Act) and the GDPR for clients in the EU/UK.
 *
 * It describes what this website actually does: the contact and Hire forms email enquiries through Resend,
 * nothing is stored in a database, the site sets no cookies, and visits are counted with cookie-free Vercel
 * Web Analytics (on Vercel only). If any of that changes (for example you add a booking widget or another
 * analytics tool), update this file and the date below.
 *
 * TODO before launch:
 * - Confirm the retention period in "How long we keep it" (12 months is a suggestion).
 * - Name your email provider in "Who we share it with" (e.g. Google Workspace, Zoho Mail).
 * - Add your registered business name and address to "Who we are", if you have them.
 * - Have the finished policy reviewed by a lawyer or compliance adviser.
 */
export const privacy = {
  /** Change this whenever you change the policy. */
  updated: { iso: "2026-11-16", label: "16 November 2026" },

  intro: `How ${site.name} collects, uses and protects the personal data you share with us, in plain language.`,

  /** The "In short" box at the top. */
  summary: [
    "We only collect what you choose to send us, mainly through the contact form.",
    "We use it to reply to you and, if we work together, to run your project.",
    "We don't sell your data, show ads, or use tracking cookies.",
    "You can ask us to see, correct or delete your data at any time.",
  ],

  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `${site.name} is a software studio run by two partners, ${partners}. In this policy, "we" and "us" means ${site.name}.`,
        `Under India's Digital Personal Data Protection Act, 2023 (the "DPDP Act"), we are the data fiduciary for the personal data described here: we decide why and how it's used, and we're responsible for protecting it.`,
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: ["We only collect personal data you choose to give us:"],
      items: [
        "Contact and Hire forms: your name and email address and, if you add them, your phone number, company, the partner you'd like to work with, the service you need, your budget range and your message.",
        "Email, phone or WhatsApp: whatever you include when you contact us directly.",
        "If we work together: the details needed to run the project, such as the contact details of the people on your team and your invoicing details.",
      ],
      after: [
        "Like any website, our hosting provider automatically records basic technical information when you visit, such as your IP address, browser type and the pages requested. These logs are used only to keep the site running and secure.",
        "We also count visits with Vercel Web Analytics, so we can see which pages are useful. It doesn't use cookies and doesn't store your IP address. For each page view it records the page, the site that sent you, your approximate location (country, region and city), and your browser, operating system and device type. Visits are grouped using an anonymous code that is discarded after 24 hours, so we only ever see totals, never who you are.",
      ],
    },
    {
      id: "what-we-dont-collect",
      title: "What we don't collect",
      items: [
        "This website doesn't set cookies, and it has no advertising or cross-site tracking tools.",
        "If you use the light/dark switch, your choice is saved in your own browser (local storage) so the site remembers it. It never leaves your device.",
        "We don't need sensitive information such as financial, health or identity documents. Please don't include them in your message.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      items: [
        "To reply to your enquiry and talk about your project.",
        "To prepare a proposal or quote, if you ask for one.",
        "If we work together, to deliver, support and invoice the project.",
        "To keep the website and our inboxes safe from spam and abuse.",
        "To see, as anonymous totals, which pages visitors find useful, so we can improve the site.",
        "To meet our legal obligations, such as keeping tax and accounting records.",
      ],
      after: [
        "You share these details voluntarily so that we can respond to you, and we use them only for the purposes above, as the DPDP Act permits. We won't use them for anything else, such as marketing, without asking you first.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: [
        "Your details are seen only by the two of us. We don't sell personal data or share it with anyone for their own marketing. We use a few service providers (data processors) that handle data on our behalf and only as we instruct:",
      ],
      items: [
        "Resend, which delivers contact-form messages to our inboxes.",
        "Vercel, which hosts the website, keeps the technical logs described above and provides our visitor statistics.",
        "Our email provider, where your messages to us are stored.",
      ],
      after: [
        "Some of these providers store data outside India. We only use providers that protect it with appropriate safeguards, and we don't transfer personal data to any country the Government of India has restricted.",
        "If you message us on WhatsApp, that conversation is also covered by WhatsApp's own privacy policy. We may also disclose information when the law requires it, for example to comply with a court order.",
      ],
    },
    {
      id: "how-long-we-keep-it",
      title: "How long we keep it",
      body: [
        "We keep enquiries only as long as we need them. If we don't go on to work together, we delete your enquiry within 12 months of our last conversation. If we do, we keep project records for as long as the project runs, and afterwards only as long as the law requires (for example, for tax records).",
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      body: [
        "The website is served over an encrypted connection (HTTPS), and only the two partners can read the enquiries it sends. We use reasonable security measures to protect our accounts and devices.",
        "If a personal data breach ever affects your data, we'll tell you and the Data Protection Board of India, as the DPDP Act requires.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: ["Under the DPDP Act, you can:"],
      items: [
        "Ask for a summary of the personal data we hold about you, how we use it and who we've shared it with.",
        "Ask us to correct, complete or update it.",
        "Ask us to delete it, unless we have to keep it by law.",
        "Withdraw your consent, or tell us to stop using your data, at any time. This doesn't affect anything we did before.",
        "Nominate someone to use these rights on your behalf if you die or become unable to.",
        "Raise a complaint (grievance) with us about how we've handled your data, and get a response.",
      ],
      after: [
        `To use any of these rights, email us at ${site.email}. We may ask you to confirm your identity first. We'll respond as soon as we can, and always within the time the law allows.`,
        "If you're not satisfied with our response, you can complain to the Data Protection Board of India.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "This website is meant for businesses and adults. We don't knowingly collect personal data from anyone under 18. If you're under 18, please ask a parent or guardian to contact us for you. If you think a child has sent us their details, tell us and we'll delete them.",
      ],
    },
    {
      id: "outside-india",
      title: "Visitors outside India",
      body: [
        "If you're in the European Union or the United Kingdom, you have similar rights under the GDPR, and you can use them in the same way by emailing us. We use your data to take the steps you ask for before we agree to work together, and in our legitimate interest of running our business. You can also complain to your local data protection authority.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "If we change how we handle personal data, we'll update this page and the date at the top. Please check back from time to time.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [
        `For questions, requests or complaints about your personal data, email ${site.email}. The two partners, ${partners}, handle every request personally.`,
      ],
    },
  ] satisfies PolicySection[],
};
