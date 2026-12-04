// The resume, in one place. Both the Resume section of the page and the
// downloadable PDF are built from this file, so they can never disagree.
// To update the resume: edit this file, open a PR, merge, approve.
//
// Never add a phone number or street address here: this is published.

export interface ResumeEntry {
  title: string;
  org: string; // where (company, school, website); "" to leave the line out
  dates: string;
  bullets: string[];
}

export interface Resume {
  name: string;
  location: string;
  links: { label: string; url: string }[];
  summary: string;
  skills: { label: string; items: string }[];
  projects: ResumeEntry[];
  experience: ResumeEntry[];
  education: ResumeEntry[];
  certifications: string[];
}

export const resume: Resume = {
  name: "Jeffrey Doughty",
  location: "Orange County, CA",
  // Shown in the PDF's header line only (the page has its own Contact section).
  links: [
    { label: "jeff@jeffreydoughty.com", url: "mailto:jeff@jeffreydoughty.com" },
    { label: "jeffreydoughty.com", url: "https://jeffreydoughty.com" },
    { label: "github.com/hollewood32-gif", url: "https://github.com/hollewood32-gif" },
  ],
  summary:
    "U.S. Navy veteran with cybersecurity and electrical technician training, seeking an entry-level IT support " +
    "or help desk role. Hands-on experience monitoring systems, testing equipment, troubleshooting faults and " +
    "documenting results, plus 4+ years of high-volume customer service. Calm under pressure, detail-oriented " +
    "and quick to learn new systems.",
  skills: [
    {
      label: "Troubleshooting & diagnostics",
      items: "systematic fault-finding, system monitoring, performance testing, preventive maintenance, clear documentation of issues",
    },
    {
      label: "IT & security",
      items: "cybersecurity fundamentals; voice, data and video cabling; digital logic and control systems",
    },
    {
      label: "Software & cloud",
      items: "TypeScript, HTML, CSS, SQL; Git and GitHub pull requests; automated testing; CI/CD with GitHub Actions; Cloudflare Workers, D1 and DNS",
    },
    {
      label: "Customer support",
      items: "high-volume service, resolving customer issues, POS and cash register systems, online order fulfillment",
    },
    {
      label: "Electrical & hardware",
      items: "AC/DC circuits, motors, transformers, circuit breakers, wiring and splicing, photovoltaics",
    },
    {
      label: "Safety & procedures",
      items: "strict compliance with operating and safety procedures, OSHA 10",
    },
  ],
  projects: [
    {
      title: "Ragdoll Fling",
      org: "fling.jeffreydoughty.com",
      dates: "2026",
      bullets: [
        "Built a browser physics game in TypeScript with Matter.js and HTML Canvas, playable with a mouse or a touchscreen.",
        "Set up a CI/CD pipeline: every pull request is linted, type-checked, tested and gets a preview link; merges deploy to staging, and production deploys after manual approval.",
        "Added an online leaderboard: an API on Cloudflare Workers with a D1 database, migrations run by the pipeline, server-side validation and rate limiting.",
      ],
    },
    {
      title: "Portfolio website",
      org: "jeffreydoughty.com",
      dates: "2026",
      bullets: [
        "Built with Vite and TypeScript on the same pipeline. The page's resume and this PDF are generated from one data file at build time.",
      ],
    },
  ],
  experience: [
    {
      title: "Security Officer",
      org: "Bosphorus Imports",
      dates: "Mar 2026 – Dec 2026",
      bullets: [
        "Verified paperwork for all outgoing orders before shipments left the facility.",
        "Secured the facility gate and controlled access to the site.",
      ],
    },
    {
      title: "Customer Service Associate",
      org: "Vons",
      dates: "Jan 2021 – Jul 2025",
      bullets: [
        "Resolved customer questions and problems quickly and courteously in a high-volume store.",
        "Prepared and handed off online Drive Up & Go orders accurately and on time.",
        "Operated POS registers and processed transactions accurately.",
        "Cross-trained in Fresh Cut, Bakery and Drive Up & Go, covering wherever needed.",
        "Maintained safety, sanitation and quality standards in food preparation areas.",
      ],
    },
    {
      title: "Nuclear Equipment Technician (E-4)",
      org: "United States Navy",
      dates: "Nov 2018 – Aug 2020",
      bullets: [
        "Monitored complex reactor systems to spot faults, inefficiencies, hazards and maintenance needs.",
        "Ran surveillance tests to verify equipment performance and compliance with standards.",
        "Troubleshot equipment problems and documented system conditions accurately for the team.",
        "Followed strict operational and safety procedures in a zero-error environment.",
      ],
    },
  ],
  education: [
    { title: "Cyber Security Specialist Program", org: "", dates: "Completed 2023", bullets: [] },
    {
      title: "Electrical Technician Program",
      org: "Intercoast College",
      dates: "Completed 2022",
      bullets: [
        "Coursework: Electronics Theory & Control Systems, Digital Logic & Motor Control, Basic Electrical Construction.",
      ],
    },
  ],
  certifications: ["OSHA 10", "CPR", "Forklift Certified (Oct 2025)", "Electrical Trainee (ET) Card (pending)"],
};
