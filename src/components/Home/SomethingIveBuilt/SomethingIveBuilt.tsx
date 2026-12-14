import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowIcon from "../../Icons/ArrowIcon";
import Img from "../../smallComp/image/Img";

type Project = {
  name: string;
  company: string;
  category: string;
  description: string;
  tech: string[];
  url?: string;
  logo?: string; // falls back to a monogram tile
  logoBg?: string; // for logos drawn in white
  accent: string; // brand colour for the glow behind the logo
};

const featured = {
  name: "Space Management (SPM)",
  company: "Ocean Network Express",
  category: "Logistics",
  description:
    "Vessel space and capacity planning dashboard for ONE, one of the world's largest container carriers. I built across the Next.js UI, the GraphQL BFF and the domain/transform microservices that aggregate voyage forecasts, BSA and TEU data over gRPC and Kafka.",
  tech: ["Next.js", "NestJS", "GraphQL", "gRPC", "Kafka", "PostgreSQL"],
  url: "https://www.one-line.com",
  logo: "/img/logos/one.svg",
  accent: "#BD0F72",
  image: "/img/projects/spm.png",
};

const projects: Project[] = [
  {
    name: "InsureFast",
    company: "Personal product",
    category: "AI",
    description:
      "Vision-LLM OCR that turns photos of vehicle registrations, inspection certificates and IDs into structured data and generated documents.",
    tech: ["OpenAI Vision", "Next.js", "Express", "MinIO"],
    logo: "/img/logos/insurefast.png",
    accent: "#3B82F6",
  },
  {
    name: "Mesra Loyalty",
    company: "Setel",
    category: "Fintech",
    description:
      "Loyalty services for PETRONAS Mesra points in Malaysia's Setel app, with Capillary integration and points reversal on cancelled orders.",
    tech: ["NestJS", "Kafka", "MongoDB", "Terraform"],
    url: "https://www.setel.com",
    logo: "/img/logos/setel.svg",
    accent: "#2D9CFF",
  },
  {
    name: "Air Freight Booking",
    company: "Pelicargo",
    category: "Logistics",
    description:
      "Digital air-freight booking for freight forwarders. Added inland/LTL trucking bookings, cancellations and AWB rules.",
    tech: ["TypeScript", "Prisma", "PostgreSQL"],
    url: "https://www.pelicargo.com",
    logo: "/img/logos/pelicargo.png",
    accent: "#F26B3A",
  },
  {
    name: "Hano Portal",
    company: "Hano Health",
    category: "Healthcare",
    description:
      "US healthcare portal for insurance eligibility and patient cost estimates, driven by a CPT/STC rules engine.",
    tech: ["TypeScript", "Turborepo", "React"],
    logo: "/img/logos/hano.png",
    accent: "#14B8A6",
  },
  {
    name: "EV Charging Platform",
    company: "Watt",
    category: "Mobility",
    description:
      "Singapore EV-charging platform: charger management, reservations, idling penalties and analytics, plus a React Native app.",
    tech: ["Express", "MongoDB", "Redis", "React Native"],
    url: "https://watt.sg",
    logo: "/img/logos/watt.png",
    accent: "#FACC15",
  },
  {
    name: "AiPron",
    company: "ADB SAFEGATE",
    category: "Aviation",
    description:
      "Airport apron and flight operations suite. Built Touch-and-Go flight support and flight rule handling.",
    tech: ["Angular", "NestJS", "Prisma", "Nx"],
    url: "https://adbsafegate.com",
    logo: "/img/logos/adb-safegate.png",
    accent: "#F97316",
  },
  {
    name: "xFin Cloud Accounting",
    company: "Soreco",
    category: "Fintech",
    description:
      "Soreco's Swiss accounting web app: open items, dunning, manual payments and ledgers.",
    tech: ["Next.js", "Ant Design", "MobX", "TanStack Query"],
    url: "https://www.soreco.ch",
    accent: "#64FFDA",
  },
  {
    name: "Coaching Platform",
    company: "Coaching Workspace",
    category: "SaaS",
    description:
      "Multi-tenant coaching platform with scheduling, Google Calendar sync and an embeddable chat widget.",
    tech: ["Next.js", "MUI", "Sendbird", "Firebase"],
    url: "https://www.coachingworkspace.com",
    logo: "/img/logos/coaching-workspace.png",
    logoBg: "#1E3A8A",
    accent: "#6366F1",
  },
  {
    name: "YaraConnect",
    company: "Yara",
    category: "Agritech",
    description:
      "Yara's retailer loyalty and marketplace app. Added correlated ELK logging and APM to its microservices.",
    tech: ["Node.js", "PostgreSQL", "ELK", "Temporal"],
    url: "https://www.yara.com",
    logo: "/img/logos/yara.png",
    accent: "#1D4F91",
  },
  {
    name: "Wildlife Reserve App",
    company: "Mandai",
    category: "Tourism",
    description:
      "Backend for the park-hopping and navigation routes in the Mandai Wildlife Reserve app in Singapore.",
    tech: ["NestJS", "TypeORM", "PostgreSQL", "S3"],
    url: "https://www.mandai.com",
    logo: "/img/logos/mandai.png",
    accent: "#22C55E",
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

const LogoTile = ({
  project,
  size = "h-14 w-14",
}: {
  project: Pick<Project, "logo" | "logoBg" | "accent" | "company">;
  size?: string;
}) => (
  <div className="relative flex-none">
    <div
      className="absolute -inset-2 rounded-2xl opacity-40 blur-lg transition duration-500 group-hover:opacity-80"
      style={{ background: project.accent }}
    ></div>
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl p-2 shadow-lg ring-1 ring-white/10 transition duration-300 group-hover:scale-105 ${size}`}
      style={{ background: project.logo ? (project.logoBg ?? "#ffffff") : project.accent }}
    >
      {project.logo ? (
        <Img src={project.logo} alt={`${project.company} logo`} className="h-full w-full object-contain" />
      ) : (
        <span className="text-2xl font-black text-gray-900">{project.company[0]}</span>
      )}
    </div>
  </div>
);

const TechPills = ({ tech }: { tech: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {tech.map((t) => (
      <span
        key={t}
        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-gray-300"
      >
        {t}
      </span>
    ))}
  </div>
);

const VisitLink = ({ url, label }: { url: string; label: string }) => (
  <a
    href={url}
    target="_blank"
    rel="noreferrer"
    aria-label={`Visit ${label}`}
    className="hover:text-AAsecondary rounded-full border border-white/10 p-2 text-gray-400 transition hover:-translate-y-0.5 hover:border-current"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  </a>
);

const FeaturedCard = () => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6 }}
    className="group from-AAsecondary/60 rounded-2xl bg-gradient-to-br via-sky-500/20 to-fuchsia-500/50 p-px"
  >
    <div className="bg-AAtertiary grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-5">
      <div className="flex flex-col space-y-5 p-6 sm:p-10 lg:col-span-2">
        <div className="flex flex-row items-center space-x-4">
          <LogoTile project={featured} size="h-16 w-16" />
          <div className="flex flex-col">
            <span className="text-AAsecondary font-mono text-xs tracking-wider uppercase">
              Featured · {featured.category}
            </span>
            <span className="text-sm text-gray-400">{featured.company}</span>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-100 sm:text-3xl">{featured.name}</h3>
        <p className="text-gray-400">{featured.description}</p>
        <TechPills tech={featured.tech} />
        <div className="flex pt-2">
          <VisitLink url={featured.url} label={featured.company} />
        </div>
      </div>
      <a
        href={featured.url}
        target="_blank"
        rel="noreferrer"
        className="relative block min-h-64 overflow-hidden lg:col-span-3"
      >
        <div className="from-AAtertiary absolute inset-0 z-10 bg-gradient-to-t via-transparent to-transparent lg:bg-gradient-to-r"></div>
        <div className="h-full w-full transition duration-700 group-hover:scale-105">
          <Img src={featured.image} alt={`${featured.name} screenshot`} className="h-full w-full object-cover object-left-top" />
        </div>
      </a>
    </div>
  </motion.div>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.3 }}
    className="group rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-px transition duration-300 hover:-translate-y-1 hover:from-[var(--accent)] hover:to-fuchsia-500/40"
    style={{ "--accent": project.accent } as CSSProperties}
  >
    <div className="bg-AAtertiary flex h-full flex-col space-y-4 rounded-2xl p-6">
      <div className="flex flex-row items-start justify-between">
        <LogoTile project={project} />
        <div className="flex flex-row items-center space-x-2">
          <span
            className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-wider uppercase ${
              project.category === "AI"
                ? "ai-gradient-text border border-fuchsia-400/40"
                : "border border-white/10 text-gray-400"
            }`}
          >
            {project.category}
          </span>
          {project.url ? <VisitLink url={project.url} label={project.company} /> : null}
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-bold text-gray-100">{project.name}</h3>
        <span className="text-AAsecondary font-mono text-xs">{project.company}</span>
      </div>
      <p className="flex-1 text-sm text-gray-400">{project.description}</p>
      <TechPills tech={project.tech} />
    </div>
  </motion.div>
);

export default function SomethingIveBuilt() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  return (
    <motion.div
      id="SomethingIveBuiltSection"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="bg-AAprimary relative flex w-full flex-col space-y-12 overflow-hidden px-4 py-32 sm:px-16 md:px-16 lg:px-24 2xl:px-72"
    >
      <div className="bg-AAsecondary/5 pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full blur-3xl"></div>

      {/* // ? Title  */}
      <div className="flex flex-row items-center md:px-0">
        <ArrowIcon className={"text-AAsecondary h-5 w-5 flex-none translate-y-[2px] md:h-6 md:w-5"} />
        <div className="flex-none flex-row items-center space-x-2 pr-2">
          <span className="text-AAsecondary font-sans text-sm sm:text-xl">
            {" "}
            04.
          </span>
          <span className="w-44 text-lg font-bold tracking-wider text-gray-200 opacity-85 md:w-56 md:text-2xl">
            {" "}
            Some Things I&apos;ve Built
          </span>
        </div>
        <div className="h-[0.2px] w-full bg-gray-400 md:w-1/2 xl:w-1/3"></div>
      </div>

      <FeaturedCard />

      {/* category filter */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by industry">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
              filter === c
                ? "border-AAsecondary bg-AAsecondary/10 text-AAsecondary"
                : "hover:text-AAsecondary border-white/10 text-gray-400 hover:border-white/30"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
