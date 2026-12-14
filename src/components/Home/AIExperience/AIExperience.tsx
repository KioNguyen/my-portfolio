import { motion } from "motion/react";
import ArrowIcon from "../../Icons/ArrowIcon";

type AIProject = {
  tag: string;
  name: string;
  description: string;
  highlights: string[];
  stack: string[];
  wide?: boolean;
};

const aiProjects: AIProject[] = [
  {
    tag: "Vision LLM · Document AI",
    name: "InsureFast — AI Document OCR",
    description:
      "Turns phone photos of Vietnamese vehicle registration papers, inspection certificates and IDs into structured insurance data, then generates documents from templates.",
    highlights: [
      "Multimodal GPT extraction with strict JSON output",
      "Migrated models from GPT-4.1 → GPT-4o → GPT-5.4",
      "Multi-image upload, MinIO storage, rate limiting",
    ],
    stack: ["OpenAI Vision", "Next.js", "Express", "Turborepo", "Docker"],
    wide: true,
  },
  {
    tag: "Agentic AI · AIOps",
    name: "Incident Root-Cause Agent",
    description:
      "A Claude agent that watches Grafana alerts. On P1/P2 incidents it investigates on its own and posts a root-cause analysis to Telegram.",
    highlights: [
      "Hand-written tool-use loop with read-only Prometheus & Loki tools",
      "Bounded agent turns, rate limits, /status and /analyze commands",
    ],
    stack: ["Claude API", "Tool use", "Python", "Grafana", "Telegram"],
  },
  {
    tag: "LLM Pipeline · Automation",
    name: "AI Blog Automation",
    description:
      "The content pipeline behind this site: crawl and dedupe topics, draft posts with an LLM, approve them in Telegram, publish to a headless CMS.",
    highlights: [
      "Structured JSON generation (title, slug, markdown, tags)",
      "Human-in-the-loop approval before publish",
    ],
    stack: ["n8n", "OpenAI", "Strapi", "Next.js ISR"],
  },
  {
    tag: "Local LLM · Agents",
    name: "Self-hosted Telegram AI Agent",
    description:
      "A private chat assistant that runs fully on-device: an n8n LangChain agent backed by DeepSeek-R1 through Ollama, with no data leaving the machine.",
    highlights: ["Local inference, no external API cost"],
    stack: ["Ollama", "DeepSeek-R1", "LangChain", "n8n"],
  },
  {
    tag: "AI-Native Engineering",
    name: "Claude Code Skills & MCP",
    description:
      "I build AI into the team's daily workflow, not just into products: custom agent skills, MCP servers and guardrails for coding agents.",
    highlights: [
      "Skills that review PRs against their tickets and draft standups",
      "Claude Code docs, skills and a SonarQube MCP server at Hano Health",
      "Access control for an AI support agent on Setel's loyalty APIs",
    ],
    stack: ["Claude Code", "MCP", "Agent skills", "Hooks"],
  },
];

const toolbox = [
  {
    title: "Models",
    items: ["GPT-5.4 / GPT-4o / GPT-4.1", "Claude (Opus)", "DeepSeek-R1 (Ollama)"],
  },
  {
    title: "Techniques",
    items: [
      "Tool use & agent loops",
      "Vision / multimodal OCR",
      "Structured JSON outputs",
      "Retrieval-grounded answers",
      "Prompt engineering",
    ],
  },
  {
    title: "Tooling",
    items: ["Claude Code & MCP", "LangChain", "n8n", "OpenAI & Anthropic SDKs"],
  },
];

const AICard = ({ project, index }: { project: AIProject; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    className={`group from-AAsecondary/60 relative rounded-xl bg-gradient-to-br via-sky-500/20 to-fuchsia-500/50 p-px ${
      project.wide ? "md:col-span-2" : ""
    }`}
  >
    {/* soft glow that brightens on hover */}
    <div className="from-AAsecondary/0 to-fuchsia-500/0 group-hover:from-AAsecondary/20 absolute -inset-1 -z-10 rounded-xl bg-gradient-to-br blur-xl transition duration-500 group-hover:to-fuchsia-500/20"></div>
    <div className="bg-AAtertiary flex h-full flex-col space-y-4 rounded-xl p-6 sm:p-8">
      <span className="text-AAsecondary font-mono text-xs tracking-wider uppercase">
        {project.tag}
      </span>
      <h3 className="text-xl font-bold text-gray-100 sm:text-2xl">{project.name}</h3>
      <p className="text-sm text-gray-400 sm:text-base">{project.description}</p>
      <ul className="space-y-2">
        {project.highlights.map((h) => (
          <li key={h} className="flex flex-row space-x-2 text-sm text-gray-300">
            <ArrowIcon className="text-AAsecondary h-5 w-4 flex-none" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="border-AAsecondary/30 text-AAsecondary/90 bg-AAsecondary/5 rounded-full border px-3 py-1 font-mono text-xs"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

export default function AIExperience() {
  return (
    <motion.div
      id="AISection"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65 }}
      className="bg-AAprimary relative flex w-full flex-col items-center overflow-hidden px-4 py-24 sm:px-16 lg:px-24 2xl:px-72"
    >
      {/* ambient background orbs */}
      <div className="bg-AAsecondary/10 pointer-events-none absolute top-10 -left-32 h-96 w-96 rounded-full blur-3xl"></div>
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl"></div>

      <div className="relative flex w-full max-w-6xl flex-col space-y-12">
        <div className="flex flex-row items-center">
          <ArrowIcon className="text-AAsecondary h-4 w-4 flex-none md:h-6 md:w-5" />
          <span className="text-AAsecondary font-sans text-sm sm:text-xl"> 02.</span>
          <span className="flex-none px-3 text-lg font-bold tracking-wider text-gray-200 opacity-85 md:text-2xl">
            AI Engineering
          </span>
          <div className="h-[0.2px] w-full bg-gray-400 md:w-1/2 xl:w-1/3"></div>
        </div>

        <p className="font-Header max-w-3xl text-base tracking-wide text-gray-400 sm:text-lg">
          I build{" "}
          <span className="ai-gradient-text font-semibold">LLM-powered products</span>{" "}
          end to end: vision models that read real-world documents, agents that
          call tools and investigate incidents, and automation pipelines with a
          human in the loop. All of it ships on the same production-grade
          TypeScript and cloud stack I use every day.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {aiProjects.map((project, index) => (
            <AICard key={project.name} project={project} index={index} />
          ))}
        </div>

        {/* AI toolbox */}
        <div className="border-AAsecondary/20 bg-AAtertiary/60 grid grid-cols-1 gap-8 rounded-xl border p-6 backdrop-blur sm:p-8 md:grid-cols-3">
          {toolbox.map((group) => (
            <div key={group.title} className="space-y-3">
              <span className="ai-gradient-text font-mono text-sm font-semibold tracking-wider uppercase">
                {group.title}
              </span>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex flex-row items-center space-x-2 text-sm text-gray-300">
                    <span className="bg-AAsecondary h-1.5 w-1.5 flex-none rounded-full"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
