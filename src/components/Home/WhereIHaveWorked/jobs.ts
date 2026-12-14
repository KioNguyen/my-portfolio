export type Job = {
  company: string;
  url?: string;
  title: string;
  stack: string;
  date: string;
  tasks: { text: string; keywords: string[] }[];
};

// Dates after 2023 come from git commit history on client repos; earlier ones from the resume.
export const jobs: Job[] = [
  {
    company: "Setel",
    url: "https://www.setel.com",
    title: "Backend Engineer",
    stack: "NestJS",
    date: "September 2026 – Present",
    tasks: [
      {
        text: "Building the loyalty services behind PETRONAS Mesra points in Malaysia's Setel fuel & payments app: earning, points balance, orders and memberships on NestJS, Kafka and MongoDB.",
        keywords: ["PETRONAS Mesra", "NestJS", "Kafka", "MongoDB"],
      },
      {
        text: "Integrated the Capillary loyalty platform: member sync, points-balance events and earn reversal with retry when orders are cancelled.",
        keywords: ["Capillary", "earn reversal"],
      },
      {
        text: "Owned infra changes through GitOps and Terraform on AWS (Kafka topics, S3 lifecycle rules, cron concurrency), plus a Node 24 upgrade and a large unit/e2e test-coverage push.",
        keywords: ["GitOps", "Terraform", "AWS", "Node 24"],
      },
      {
        text: "Added scoped access permissions so an AI support agent can safely call loyalty admin APIs.",
        keywords: ["AI support agent"],
      },
    ],
  },
  {
    company: "ADB SAFEGATE",
    url: "https://adbsafegate.com",
    title: "Full-stack Engineer (via Saigon Technology)",
    stack: "Angular / Node",
    date: "June 2026 – August 2026",
    tasks: [
      {
        text: "Worked on AiPron, ADB SAFEGATE's airport apron and flight operations suite, in an Nx monorepo with Angular, NestJS, Prisma and Keycloak.",
        keywords: ["AiPron", "Angular", "NestJS", "Keycloak"],
      },
      {
        text: "Built Touch-and-Go flight support and flight business rules (actual-time checks, boarding-status updates, No Parking handling).",
        keywords: ["Touch-and-Go"],
      },
      {
        text: "Made audit exports time-zone aware and added permission checks to flight-settings endpoints.",
        keywords: ["audit exports"],
      },
    ],
  },
  {
    company: "Pelicargo",
    url: "https://www.pelicargo.com",
    title: "Software Engineer",
    stack: "TypeScript",
    date: "March 2026 – September 2026",
    tasks: [
      {
        text: "Built features for Pelicargo, an MIT-born digital air-freight platform where forwarders quote and book cargo with airlines, on a TypeScript and Prisma monorepo.",
        keywords: ["air-freight", "Prisma"],
      },
      {
        text: "Shipped inland/LTL trucking bookings through an Echo adapter, combining first-mile trucking with air freight in one booking.",
        keywords: ["inland/LTL trucking", "Echo"],
      },
      {
        text: "Added the admin cancel-booking workflow, AWB requirement rules and provider resolution in the rate aggregator.",
        keywords: ["AWB", "aggregator"],
      },
    ],
  },
  {
    company: "Hano Health",
    title: "Full-stack Engineer",
    stack: "TypeScript",
    date: "December 2025 – May 2026",
    tasks: [
      {
        text: "Built the multi-tenant Hano Portal for US healthcare providers: insurance eligibility checks, patient cost estimates, care plans and fee schedules (Turborepo).",
        keywords: ["multi-tenant", "eligibility", "cost estimates", "Turborepo"],
      },
      {
        text: "Designed the eligibility rules engine: CPT/STC filtering, in/out-of-network checks, out-of-pocket max caps and multiple-procedure reductions.",
        keywords: ["rules engine", "CPT/STC"],
      },
      {
        text: "Delivered the estimation UI, send-estimate links, tenant domain/CORS detection and CSV validation tooling.",
        keywords: ["estimation UI"],
      },
      {
        text: "Introduced AI-assisted development to the team: Claude Code docs and skills, plus a SonarQube MCP server setup.",
        keywords: ["Claude Code", "MCP"],
      },
    ],
  },
  {
    company: "Watt",
    url: "https://watt.sg",
    title: "Full-stack Engineer",
    stack: "Node / React Native",
    date: "August 2025 – February 2026",
    tasks: [
      {
        text: "Developed Singapore's Watt EV-charging platform: the web admin, mobile API (Express, MongoDB, Redis, Bull) and the React Native driver app.",
        keywords: ["EV-charging", "Express", "MongoDB", "React Native"],
      },
      {
        text: "Built charge point/EVSE management: status sync, availability, time-slot reservations and idling penalties.",
        keywords: ["EVSE", "reservations"],
      },
      {
        text: "Shipped analytics dashboards for locations, chargers and sessions, backed by scheduled aggregation jobs.",
        keywords: ["analytics dashboards"],
      },
    ],
  },
  {
    company: "Yara",
    url: "https://www.yara.com",
    title: "Backend Engineer (via ABC Digital)",
    stack: "Node.js",
    date: "July 2025 – August 2025",
    tasks: [
      {
        text: "Worked on YaraConnect, Yara's retailer loyalty and marketplace app for smallholder farming markets, across loyalty, marketplace and intermediate microservices.",
        keywords: ["YaraConnect", "microservices"],
      },
      {
        text: "Added request-correlated logging to an ELK collector by moving from cls-hooked to AsyncLocalStorage, plus Filebeat/Logstash and an Instana APM proof of concept.",
        keywords: ["ELK", "AsyncLocalStorage", "Instana"],
      },
    ],
  },
  {
    company: "Soreco (xFin)",
    url: "https://www.soreco.ch",
    title: "Frontend Engineer (via The IT Source)",
    stack: "Next.js",
    date: "July 2024 – August 2025",
    tasks: [
      {
        text: "Main frontend contributor to xFin, Soreco's Swiss cloud accounting web app, built with Next.js 14, Ant Design, MobX and TanStack Query.",
        keywords: ["xFin", "Next.js 14", "Ant Design", "TanStack Query"],
      },
      {
        text: "Built debtor/creditor open items, dunning and manual payments, with draggable tables and context-menu actions.",
        keywords: ["open items", "dunning", "manual payments"],
      },
      {
        text: "Delivered the login and company-selection flow, the error-list UI and ledger filters.",
        keywords: ["company-selection"],
      },
    ],
  },
  {
    company: "Ocean Network Express",
    url: "https://www.one-line.com",
    title: "Full-stack Engineer (via CyberLogitec)",
    stack: "NestJS / Next.js",
    date: "July 2023 – June 2025",
    tasks: [
      {
        text: "Built SPM, ONE's vessel space and capacity planning dashboard: a Next.js UI, GraphQL BFF, domain and transform microservices using gRPC, Kafka, PostgreSQL and MongoDB.",
        keywords: ["SPM", "GraphQL", "gRPC", "Kafka"],
      },
      {
        text: "Wrote the transform service's voyage (VVD) aggregation and forecast/BSA/TEU logic, plus the domain-service migrations.",
        keywords: ["VVD", "TEU"],
      },
      {
        text: "Upgraded Node.js to 22 across services, hardened the GitHub Actions CI/CD, and added Datadog tracing and e2e tests.",
        keywords: ["Node.js", "GitHub Actions", "Datadog"],
      },
    ],
  },
  {
    company: "Coaching Workspace",
    url: "https://www.coachingworkspace.com",
    title: "Frontend Engineer",
    stack: "Next.js",
    date: "April 2023 – November 2024",
    tasks: [
      {
        text: "Built a multi-tenant coaching platform with Next.js and MUI: scheduling, sessions, chat and an embeddable universal widget.",
        keywords: ["multi-tenant", "Next.js", "MUI", "universal widget"],
      },
      {
        text: "Implemented availability and event-template scheduling, and per-tenant dynamic domains with Google Calendar integration.",
        keywords: ["Google Calendar", "dynamic domains"],
      },
      {
        text: "Built widget chat on Sendbird with a rich-text composer and conversation fixes.",
        keywords: ["Sendbird"],
      },
    ],
  },
  {
    company: "Witco",
    url: "https://witco.app",
    title: "Full-stack Engineer",
    stack: "Meteor / Angular",
    date: "September 2023 – January 2024",
    tasks: [
      {
        text: "Worked on Witco, a workplace and building community app, using a Meteor backend and an Angular frontend.",
        keywords: ["Meteor", "Angular"],
      },
      {
        text: "Added marketplace service types (hotel, restaurant, food, taxi) with translations, and organization management rules.",
        keywords: ["marketplace"],
      },
    ],
  },
  {
    company: "CMC Global",
    url: "https://cmcglobal.com.vn",
    title: "Full-stack Developer & Mentor",
    stack: "NestJS",
    date: "December 2021 – 2023",
    tasks: [
      {
        text: "Built NestJS microservices over Kafka, a GraphQL BFF and SSO authentication on PostgreSQL/TypeORM with Clean Architecture.",
        keywords: ["NestJS", "Kafka", "GraphQL", "SSO"],
      },
      {
        text: "Developed Next.js frontends in a Turborepo with Apollo, Zustand, React Query and XState, and set up CI/CD on GCP and Kubernetes.",
        keywords: ["Turborepo", "XState", "GCP", "Kubernetes"],
      },
      {
        text: "Mentored a team of up to 7: onboarding, architecture walkthroughs and code reviews.",
        keywords: ["Mentored"],
      },
    ],
  },
  {
    company: "Samsung (SEHC)",
    title: "Full-stack Developer",
    stack: "Node.js",
    date: "August 2020 – December 2021",
    tasks: [
      {
        text: "Developed IoT components with Next.js and a Clean Architecture Node.js/PostgreSQL backend for Samsung Electronics HCMC CE Complex.",
        keywords: ["IoT", "Next.js", "Clean Architecture"],
      },
      {
        text: "Wrote unit tests with Jest and Cypress, keeping coverage above 80%.",
        keywords: ["Jest", "Cypress"],
      },
    ],
  },
  {
    company: "VNPT",
    url: "https://vnpt.com.vn",
    title: "Full-stack Developer",
    stack: "React / Node",
    date: "December 2018 – August 2020",
    tasks: [
      {
        text: "Developed two SaaS systems with ReactJS, NodeJS, ExpressJS and MongoDB, with SSO authentication and 80% unit-test coverage.",
        keywords: ["SaaS", "ReactJS", "ExpressJS", "SSO"],
      },
    ],
  },
];
