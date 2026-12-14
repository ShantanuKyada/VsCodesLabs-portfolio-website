import type { Project } from "@/types/content";

/**
 * Case studies. Each entry becomes a card on /projects and a page at /projects/<slug>.
 *
 * TODO for every project (see CONTENT_CHECKLIST.md):
 *  - `stack`: the tools you actually used (the section stays hidden while empty)
 *  - `year`, `client`, `role`
 *  - `results`: real outcomes, numbers if you have them
 *  - `cover.image`: a screenshot in /public/images/projects (1600×1000)
 *  - confirm the features below match what you built
 *  - `team`: keep only the partner(s) who actually worked on each project
 */
export const projects: Project[] = [
  {
    slug: "apparel-60",
    name: "Apparel 60",
    category: "E-commerce",
    tagline: "A complete online store for a clothing brand.",
    summary:
      "A production e-commerce platform for Apparel 60, covering catalogue, cart, checkout and order management. Live at apparel60.co.in.",
    industry: "Fashion & apparel retail",
    liveUrl: "https://www.apparel60.co.in",
    role: "Design, development, launch & ongoing maintenance",
    services: ["ecommerce", "maintenance"],
    team: ["shantanu-kyada", "vedant-chauhan"],
    stack: [],
    challenge:
      "Apparel 60 needed its own storefront to sell directly to customers: a catalogue the team can update without a developer, and a smooth path from browsing to paying on any device.",
    solution:
      "We built and launched a custom e-commerce platform: the customer-facing store, a cart and checkout flow, and the admin tools the team uses to manage products and orders. We continue to maintain and improve it.",
    features: [
      {
        title: "Product catalogue",
        description: "Categories, product pages, sizes and variants that the team manages from the admin panel.",
      },
      {
        title: "Cart & checkout",
        description: "A short checkout with online payments, built mobile-first.",
      },
      {
        title: "Order management",
        description: "Orders, statuses and customer details in one dashboard.",
      },
      {
        title: "Ongoing maintenance",
        description: "Updates, fixes and new features after launch.",
      },
    ],
    results: ["Live in production at apparel60.co.in", "Maintained by us since launch"],
    cover: {
      variant: "store",
      from: "#f97362",
      to: "#f6b35c",
      image: "/images/projects/apparel-60.jpg",
      imageAlt:
        "Apparel 60 home page: a “Just Arrived” banner beside a model in a purple floral wrap top and dark jeans",
    },
    // Screenshots of the live store, shown in the case study's "A closer look" gallery.
    gallery: [
      {
        src: "/images/projects/apparel-60-product.jpg",
        alt: "Apparel 60 product page for a maroon co-ord set, with colour and size options, Add to Cart and Buy Now",
        caption: "Product page with colours, sizes, Add to Cart and Buy Now.",
      },
      {
        src: "/images/projects/apparel-60-catalogue.jpg",
        alt: "Apparel 60 catalogue: a grid of women's tops and trousers beside category and availability filters",
        caption: "The full catalogue, with category filters and sorting.",
      },
      {
        src: "/images/projects/apparel-60-best-sellers.jpg",
        alt: "Apparel 60 Best Sellers row on the home page, showing shorts and co-ord sets with prices in rupees",
        caption: "Best sellers on the home page, with Quick Add.",
      },
      {
        src: "/images/projects/apparel-60-phone-home.jpg",
        alt: "Apparel 60 on a phone: the “Brands You Know” banner with a model in an orange printed shirt",
        caption: "Home",
        device: "phone",
      },
      {
        src: "/images/projects/apparel-60-phone-trending.jpg",
        alt: "Apparel 60 on a phone: the Trending section, a two-column grid of women's tops and trousers with prices",
        caption: "Trending",
        device: "phone",
      },
      {
        src: "/images/projects/apparel-60-phone-women.jpg",
        alt: "Apparel 60 on a phone: the Women collection page with category chips and product photos",
        caption: "Women's collection",
        device: "phone",
      },
    ],
    featured: true,
  },
  {
    // Our own product, "AMS by VSCodesLabs". The slug stays "appointment-saas" so existing links keep working.
    slug: "appointment-saas",
    name: "AMS",
    category: "SaaS platform",
    tagline: "From hello to paid, in one smooth flow.",
    summary:
      "Our own product: bookings, walk-ins, bills and udhaar khata in one place, for every branch, on the desk computer and every phone. Built for salons first, and for any business that runs on appointments.",
    industry: "Salons, clinics and other appointment businesses",
    role: "Product, design, development & brand",
    services: ["saas", "web"],
    team: ["shantanu-kyada", "vedant-chauhan"],
    stack: [], // TODO: the technologies AMS is built with.
    challenge:
      "Most salons run on a register, a WhatsApp group and the receptionist's memory. That's where no-shows, clashing bookings, udhaar that never comes back and staff disputes start, and an owner who isn't at the counter can't see any of it.",
    solution:
      "We designed, built and branded AMS: one system for the front desk, billing, the team and the owner, in the browser on the desk computer and every phone, with nothing to install. Bookings can't clash, walk-ins get a fair queue, every rupee owed sits on the customer's khata with a limit, and owners see every branch side by side. Each business can use its own logo and colours, and the wording adapts for clinics, law firms and consultancies.",
    features: [
      {
        title: "Booking in under a minute",
        description:
          "Several services back to back, the usual stylist suggested, and only times that are really free. Two bookings can never clash for the same stylist.",
      },
      {
        title: "Walk-ins with a fair queue",
        description:
          "Queue numbers, waiting times, and who is free now and until when. Start now, or give the next free time with the stylist they want.",
      },
      {
        title: "Bills and udhaar khata",
        description:
          "GST bills with offers applied automatically, and cash, UPI and card on one bill. Pay later with a credit limit per customer, on a khata whose entries are never edited.",
      },
      {
        title: "Reminders on WhatsApp",
        description:
          "Confirmations, visit reminders and polite payment reminders in any language, once the salon connects its number. Customers move or cancel from a private link, with no app or account.",
      },
      {
        title: "The team on their phones",
        description:
          "Each stylist sees their own day and asks for leave or a reschedule there. Commission is worked out from the bills the same way every time.",
      },
      {
        title: "Every branch, side by side",
        description:
          "An owner dashboard, 24 reports with Excel download and an activity log. Branch staff see only their own branch's bookings, bills and cash.",
      },
    ],
    results: [
      "Every page checked for all five roles on desktop and phone, with 113 automated browser tests run before every change",
      "Launch kit ready for salon owners: a 90-second intro film, social posts and a brand identity",
    ],
    cover: {
      variant: "calendar",
      from: "#6d28d9",
      to: "#a78bfa",
      image: "/images/projects/ams.webp",
      imageAlt:
        "AMS key visual: the tagline “From hello to paid, in one smooth flow.” beside the owner dashboard on a desktop and two phones",
    },
    // From the AMS sales kit (December 2026).
    video: {
      src: "/videos/ams-intro.mp4",
      poster: "/images/projects/ams-intro-poster.webp",
      title: "AMS intro film",
      duration: "1:30",
      caption: "The 90-second intro film: the problem, the product, who it's for and what it covers. No sound.",
      width: 1920,
      height: 1080,
    },
    gallery: [
      {
        src: "/images/projects/ams-every-phone.webp",
        alt: "AMS on six phones, one per role: the owner's dashboard, the front desk's day and walk-in queue, udhaar and dues, a team member's day, and the customer's own booking link",
        caption: "One system on every phone in the business, from the owner to the customer.",
        device: "poster",
        width: 1920,
        height: 1080,
      },
      {
        src: "/images/projects/ams-front-desk.webp",
        alt: "“Book in a few taps. Walk-ins get a fair queue.” A booking time picker beside the walk-in queue on a phone",
        device: "poster",
        width: 1080,
        height: 1350,
      },
      {
        src: "/images/projects/ams-billing-udhaar.webp",
        alt: "“Bill in seconds. Collect every rupee.” Pending payments by age, a ₹1,705 bill split across UPI and cash, and a WhatsApp payment reminder",
        device: "poster",
        width: 1080,
        height: 1350,
      },
      {
        src: "/images/projects/ams-reminders.webp",
        alt: "“Reminders on WhatsApp. Changes from their own link.” A WhatsApp booking confirmation beside the customer's booking page",
        device: "poster",
        width: 1080,
        height: 1350,
      },
      {
        src: "/images/projects/ams-make-it-yours.webp",
        alt: "“Your logo, your colours, your words.” The dashboard in violet, teal, rose and dark themes, with wording for salons, clinics, law firms and consultancies",
        device: "poster",
        width: 1080,
        height: 1350,
      },
    ],
    featured: true,
  },
  {
    slug: "diamond-polymer",
    name: "Diamond Polymer",
    category: "Factory management",
    tagline: "Custom software that runs the factory, from inventory to shipments.",
    summary:
      "A custom application built for Diamond Polymer to manage factory operations end to end, from raw-material inventory through to dispatch and shipments.",
    industry: "Manufacturing",
    client: "Diamond Polymer",
    confidential: true,
    role: "Requirements, design & full-stack development",
    services: ["business-software", "maintenance"],
    team: ["shantanu-kyada", "vedant-chauhan"],
    stack: [],
    challenge:
      "Stock, production and dispatch were tracked in separate places, so nobody had a reliable, up-to-date view of what was in the factory or what had shipped.",
    solution:
      "We built a single application around the factory's own workflow: inventory is recorded as it arrives, moves through production, and leaves as tracked shipments, with reports at every stage.",
    features: [
      {
        title: "Inventory management",
        description: "Raw materials and finished goods, with stock levels that update as work happens.",
      },
      {
        title: "Production tracking",
        description: "Follow material through each stage of the factory floor.",
      },
      {
        title: "Shipment management",
        description: "Dispatch orders, track shipments and keep delivery records.",
      },
      {
        title: "Reports",
        description: "Stock, production and dispatch reports for management.",
      },
    ],
    results: ["One system replacing scattered records", "In daily use on the factory floor"],
    cover: { variant: "dashboard", from: "#18a38a", to: "#3cc6c0" },
    featured: true,
  },
  {
    slug: "mv-bot",
    name: "MV Bot",
    category: "AI chatbot",
    tagline: "A conversational assistant that handles routine questions around the clock.",
    // TODO: describe what MV Bot does, who uses it and where it runs.
    summary:
      "MV Bot is a chatbot application that answers questions, guides users and handles routine conversations automatically.",
    industry: "Customer support",
    role: "Design & development",
    services: ["chatbots"],
    team: ["shantanu-kyada", "vedant-chauhan"],
    stack: [],
    challenge:
      "Teams lose hours answering the same questions again and again, and customers who message outside working hours wait for a reply.",
    solution:
      "We built MV Bot, a chatbot that answers common questions instantly, guides users to the right information and hands the conversation to a person when it needs one.",
    features: [
      {
        title: "Natural conversations",
        description: "Understands questions written the way people actually type them.",
      },
      {
        title: "Always available",
        description: "Replies instantly at any hour.",
      },
      {
        title: "Human handoff",
        description: "Passes complex conversations to your team with context.",
      },
    ],
    results: ["Instant answers to routine questions"],
    cover: { variant: "chat", from: "#2f3440", to: "#59617a" },
    featured: true,
  },
  {
    // A concept site, built to show the interaction design and motion we can ship. Its people, stories, partner
    // companies and figures are all illustrative (its footer says so), so none of them are claimed here.
    // Source: github.com/vedant-chauhan/Demo_WissensTecknik. Not featured: the home page's "Work" section is for
    // products running for real businesses.
    slug: "wissenstecknik",
    name: "WissensTecknik",
    category: "Website concept",
    tagline: "A careers site for a tech-training brand, with something to play with on every page.",
    summary:
      "A front-end concept for an ed-tech careers brand: six pages, a page for every program and lead capture throughout, built to show the interaction design and motion we can ship. Its people and figures are illustrative.",
    industry: "Education & career training (concept)",
    liveUrl: "https://wissenstecknik.vercel.app",
    year: "2026",
    role: "Design, motion & front-end development",
    services: ["web"],
    team: ["shantanu-kyada", "vedant-chauhan"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "GSAP", "Lenis", "Framer Motion", "Matter.js", "WebGL"],
    challenge:
      "A training brand's website has two jobs: earn a visitor's trust quickly, and turn their curiosity into a callback request. We wanted to show a site that does both with a character of its own, rather than another grid of course cards.",
    solution:
      "We designed an editorial system (cream paper and ink bands, a giant display face, one italic serif word per headline, mono labels) and a small motion library on GSAP, Lenis, Framer Motion, Matter.js and a WebGL shader. Each of the six pages has something to touch, every program opens at its own shareable address, and one short lead form handles callbacks, demo classes, syllabus downloads and seat reservations. With reduced motion, every effect rests in a still state and no content waits for an animation.",
    features: [
      {
        title: "A hero you can touch",
        description:
          "A WebGL liquid field in the brand colours bends around the cursor and ripples on click, while the headline cycles Learn. Build. Get hired. and its letters thin out near the pointer.",
      },
      {
        title: "Programs, browsed three ways",
        description:
          "Filter by category, level or search, then browse as a grid, a list or a 3D orbit. Each card shows the monthly EMI, total fee, next cohort and seats left.",
      },
      {
        title: "A page for every program",
        description:
          "The card's cover morphs into a full program page at its own address, with the curriculum, a cohort picker, fees, and reserve, syllabus and counsellor actions.",
      },
      {
        title: "One short lead form",
        description:
          "Callbacks, demo classes, syllabus downloads (a PDF made in the browser) and seat reservations ask only for a name and an Indian mobile number, with WhatsApp as the alternative.",
      },
      {
        title: "Physics and play",
        description:
          "Tool pills to throw around, SAY HELLO letters that fall into place on Contact, a before-and-after salary chart, a compare slider and a story card that writes your name.",
      },
      {
        title: "Ready to share",
        description:
          "A build step gives every program its own link preview on WhatsApp, LinkedIn and X, and the static build runs on any host, deep links included.",
      },
    ],
    results: [
      "Live as a public demo at wissenstecknik.vercel.app",
      "Checked on phones at 360 and 412 px and on desktops from 1024 to 1920 px, with a still state for every effect under reduced motion",
      "Ready for a real CRM: every form sends its lead through one function",
    ],
    cover: {
      variant: "dashboard",
      from: "#3d5bff",
      to: "#2ee6a6",
      image: "/images/projects/wissenstecknik.webp",
      imageAlt:
        "WissensTecknik home page: the word “Learn.” in huge type over a deep blue liquid field, with Explore programs and Free callback buttons",
    },
    // Screenshots of the live demo (December 2026), shown in the case study's "A closer look" gallery.
    gallery: [
      {
        src: "/images/projects/wissenstecknik-why-us.webp",
        alt: "Why us page: “Not another course.” with “course” struck through in red and “a career engine.” written in beside it",
        caption: "Why us, where the strike-through makes the point.",
      },
      {
        src: "/images/projects/wissenstecknik-programs.webp",
        alt: "Courses page: category pills, level, search and Grid, List and Orbit views above cards for Full Stack Web Development, Data Science with AI and UI/UX Design",
        caption: "Twelve programs, with filters and three ways to browse.",
      },
      {
        src: "/images/projects/wissenstecknik-program.webp",
        alt: "Full Stack Web Development program page: the curriculum open on Web Foundations beside a cohort picker, the ₹89,999 fee and Reserve my seat",
        caption: "Each program at its own address, with curriculum, cohorts and fees.",
      },
      {
        src: "/images/projects/wissenstecknik-journey.webp",
        alt: "Home page journey at step 03, “Show up live.”: a mock live class sharing a code screen, between steps 02 and 04",
        caption: "The six-step journey scrolls sideways, each step with a small working UI.",
      },
      {
        src: "/images/projects/wissenstecknik-stories.webp",
        alt: "Stories page: “Before. After.” with three headline figures and a chart of each learner's salary before and after",
        caption: "A sortable before-and-after chart. Every figure on the site is illustrative.",
      },
      {
        src: "/images/projects/wissenstecknik-phone-programs.webp",
        alt: "WissensTecknik on a phone: “Pick your next chapter.” with 12 programs and category chips",
        caption: "Programs",
        device: "phone",
      },
      {
        src: "/images/projects/wissenstecknik-phone-program.webp",
        alt: "WissensTecknik on a phone: the Full Stack Web Development program page with its duration, weekly hours and format",
        caption: "Program page",
        device: "phone",
      },
      {
        src: "/images/projects/wissenstecknik-phone-contact.webp",
        alt: "WissensTecknik on a phone: the Contact page with colourful SAY HELLO letters piled at the bottom of the screen",
        caption: "Throwable letters",
        device: "phone",
      },
    ],
    featured: false,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);

export function projectsByMember(slug: string) {
  return projects.filter((project) => project.team.includes(slug));
}

/**
 * Other work, shown as a list under the case studies on /projects.
 * Add the smaller or confidential projects you've delivered, e.g.
 * { name: "Clinic website", category: "Website", description: "Booking-enabled site for a dental clinic." }
 */
export const otherWork: { name: string; category: string; description: string; href?: string }[] = [];
