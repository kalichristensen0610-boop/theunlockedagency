export const brand = {
  origin: "https://theunlockedagency.com",
  name: "The Unlocked Agency",
  logo: "/the-unlocked-agency.svg",
  art: "/lock-body.webp",
  trades: "/trades.webp",
  founders: "Caleb and Kali Christensen",
  portrait: "/caleb-and-kali.webp",
  method: "The Ownership Method",
  crm: "Unlocked Systems",
  colors: {
    ink: "#101010",
    paper: "#F5F2E9",
    green: "#A4C65A",
    charcoal: "#292929",
  },
  links: { login: "", calendar: "/book", crmCheckout: "", privacy: "/privacy-policy" },
  studies: [] as { title: string; story: string; link: string }[],
};
export const offers = [
  {
    name: "The Blueprint",
    title: "Do it yourself.",
    intro:
      "Follow a practical roadmap from first website to connected workflows. Build one piece at a time.",
    price: "",
    timeline: "",
    checkout: "",
    items: [
      "Written guides, visual walkthroughs and short video tutorials",
      "AI prompt library and website and landing page templates",
      "Campaign blueprints, budget guides and calculators",
      "CRM setup, automation templates and implementation checklists",
    ],
  },
  {
    name: "The Ownership Program",
    title: "Build it with us.",
    intro:
      "For established businesses ready to bring marketing in-house. We implement the systems and train the people who will run them.",
    price: "",
    timeline: "",
    checkout: "",
    items: [
      "A plan for your budget, service area and team",
      "Website, landing pages and advertising campaigns",
      "Conversion tracking, CRM setup and automated workflows",
      "Team training, documentation and transfer of agreed assets",
    ],
  },
  {
    name: "Managed Growth",
    title: "Let us run it.",
    intro:
      "Put our team in charge of day-to-day marketing while you keep oversight and agreed access to your accounts.",
    price: "",
    timeline: "",
    checkout: "",
    items: [
      "Growth strategy and advertising management",
      "Campaign optimization and reporting",
      "Technical support and automation management",
    ],
  },
];
export const [blue, program, managed] = offers;
