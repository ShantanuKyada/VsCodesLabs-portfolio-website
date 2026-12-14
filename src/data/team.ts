import type { TeamMember } from "@/types/content";

/**
 * The two partners. Each gets a card on the home and About pages and a full
 * profile at /team/<slug>.
 *
 * This is what clients use to decide whether to trust you, so replace every
 * TODO with real details. Empty fields and lists are hidden automatically.
 *
 * `career` drives the career chart and timeline on each profile and the
 * combined "Our journey" chart on the About page. Dates are "YYYY" or "YYYY-MM";
 * leave `end` out for a current role, and set `point: true` for a single date
 * (like a graduation year). `projects` lists case-study slugs, which show as links.
 * `photos` (in /public/images/team) appear as polaroids beside that entry in the timeline.
 * Kinds: education, work, freelance, founder, milestone, certification.
 * Portraits go in /public/images/team (4:5, at least 1000×1250).
 */
export const team: TeamMember[] = [
  {
    slug: "shantanu-kyada",
    name: "Shantanu Kyada",
    // TODO: confirm your title. Written from your product-management career; change it if you prefer another.
    role: "Co-founder · Product",
    // TODO: replace the headline, bio and story below with your own words. They are neutral drafts based only on
    // your real roles (Associate Product Manager → Product Manager at GNWebSoft).
    headline: "Product manager focused on turning business needs into clear, buildable plans.",
    bio: "Works on the product side of every project: understanding how the client's business runs, shaping the scope and keeping the build on track from first call to launch.",
    about: [
      "I work in product management, currently as a Product Manager at GNWebSoft. On our projects I'm involved from the first call: understanding how the client's business works, shaping the scope and turning it into a clear plan the build can follow.",
      "Once a product is live I stay close to it, looking at how people use it and planning the features the client needs next.",
    ],
    photo: "/images/team/shantanu.jpg",
    avatar: "/images/team/shantanu-avatar.jpg",
    location: "India", // TODO: city
    experienceYears: undefined, // TODO: e.g. 5
    focus: ["Product management", "Scope & planning", "Client delivery"],
    expertise: [
      { label: "Domains", items: ["E-commerce", "SaaS platforms", "Factory & business software", "AI chatbots"] },
      // TODO: the languages, frameworks and tools you use most.
      { label: "Technologies", items: [] },
    ],
    career: [
      {
        kind: "founder",
        title: "Co-founder",
        organization: "VSCodesLabs",
        // The year Shantanu and Vedant co-founded the studio (Vedant's entry and story say 2025).
        start: "2025",
        // Every studio project so far. Studio projects sit here, not under the GNWebSoft roles.
        projects: ["apparel-60", "diamond-polymer", "appointment-saas", "mv-bot", "wissenstecknik"],
      },
      {
        kind: "work",
        title: "Product Manager",
        organization: "GNWebSoft Pvt. Ltd.",
        start: "2026",
        // Shown as polaroids beside this role. Add a `caption` (e.g. "Weekend ride") if you like.
        photos: [
          {
            src: "/images/team/shantanu-2026-01.jpg",
            alt: "Shantanu Kyada standing on a beach with his arms folded",
          },
          {
            src: "/images/team/shantanu-2026-09.jpg",
            alt: "Shantanu Kyada sitting on a motorcycle beside a lake, with green hills behind",
          },
        ],
      },
      // TODO (optional): add your university and branch, e.g. organization: "…", title: "B.Tech, Computer Engineering".
      { kind: "education", title: "Graduated with a B.Tech", start: "2025", point: true },
      {
        kind: "work",
        title: "Associate Product Manager",
        organization: "GNWebSoft Pvt. Ltd.",
        start: "2024",
        end: "2026",
      },
    ],
    languages: [], // TODO: e.g. ["English", "Hindi", "Gujarati"]
    quote: undefined, // TODO: one line about how you work with clients
    email: "", // TODO: direct email, or leave empty to use the studio email
    phone: "+91 91048 39400",
    links: [
      { label: "LinkedIn", href: "" },
      { label: "GitHub", href: "" },
    ],
  },
  {
    slug: "vedant-chauhan",
    name: "Vedant Chauhan",
    // TODO: confirm your title. Written from your Data Analyst role and your work on every studio project.
    role: "Co-founder · Delivery & Data",
    // TODO: replace the headline, bio and story below with your own words. They are neutral drafts based only on
    // your real roles (Data Analyst at Inkey IT Solutions since January 2025; co-founder of VSCodesLabs since 2025).
    headline: "Data analyst and co-founder of VSCodesLabs.",
    bio: "Has worked on every VSCodesLabs project, bringing a data analyst's eye to how products are planned and improved.",
    about: [
      "I work as a Data Analyst at Inkey IT Solutions, and in 2025 I co-founded VSCodesLabs with Shantanu. I've worked on every project we've delivered, including Apparel 60, Diamond Polymer and AMS.",
      "My data background shapes how I look at a product after launch: what people actually use, where they get stuck, and what's worth improving next.",
    ],
    photo: "/images/team/vedant.jpg",
    avatar: "/images/team/vedant-avatar.jpg",
    location: "India", // TODO: city
    experienceYears: undefined, // TODO: e.g. 5
    // TODO (optional): a third focus area in your own words.
    focus: ["Data analysis", "Delivery"],
    expertise: [
      { label: "Domains", items: ["E-commerce", "SaaS platforms", "Factory & business software", "AI chatbots"] },
      // TODO: the languages, frameworks and tools you use most.
      { label: "Technologies", items: [] },
    ],
    career: [
      {
        kind: "founder",
        title: "Co-founder",
        organization: "VSCodesLabs",
        start: "2025",
        // Every studio project so far.
        projects: ["apparel-60", "diamond-polymer", "appointment-saas", "mv-bot", "wissenstecknik"],
        // Shown as polaroids beside this role. Add a `caption` (e.g. "Weekend ride") if you like.
        photos: [
          {
            src: "/images/team/vedant-terrace.jpg",
            alt: "Vedant Chauhan laughing with his arms folded at a table on a terrace lit with string lights",
          },
          {
            src: "/images/team/vedant-celebration.jpg",
            alt: "Vedant Chauhan smiling in sunglasses and a printed shirt at a colourful outdoor celebration",
          },
        ],
      },
      {
        kind: "work",
        title: "Data Analyst",
        organization: "Inkey IT Solutions Pvt. Ltd.",
        start: "2025-01",
      },
      // TODO (optional): add your university and branch.
      { kind: "education", title: "Graduated with a B.Tech", start: "2025", point: true },
    ],
    languages: [],
    quote: undefined,
    email: "",
    phone: "+91 91735 08734",
    links: [
      { label: "LinkedIn", href: "" },
      { label: "GitHub", href: "" },
    ],
  },
];

export function getMember(slug: string) {
  return team.find((member) => member.slug === slug);
}

export function firstName(member: TeamMember) {
  return member.name.split(" ")[0];
}

/** Partners' phone numbers, labelled with first names, for the contact page, footer and studio Hire page. */
export function partnerPhones() {
  return team.flatMap((member) => (member.phone ? [{ name: firstName(member), phone: member.phone }] : []));
}
