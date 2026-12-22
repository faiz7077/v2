import taskforgeImage from "../assets/projects/taskforge.png";
import rlenvsImage from "../assets/projects/rlenvs.png";
import voiceImage from "../assets/projects/voice.png";
import blueprintsImage from "../assets/projects/blueprints.png";
import cogentImage from "../assets/projects/cogent.png";
import linkanalysisImage from "../assets/projects/linkanalysis.png";
import pharmacoreImage from "../assets/projects/pharmacore.png";
import opalImage from "../assets/projects/opal.png";
import corinaImage from "../assets/projects/corina.png";

const projects = [
  {
    title: "TaskForge",
    href: "https://github.com/faiz7077/taskforge",
    description:
      "a pipeline that writes RL coding tasks with LLMs, checks them in a sandbox, measures how often a target model solves them, and keeps only the ones in a 10-30% solve band. Exports JSONL, Parquet and runnable environments.",
    image: taskforgeImage,
    imageAlt: "TaskForge",
    technologies: ["Python", "asyncio", "LLMs", "Docker", "DuckDB", "Evals"],
    github: "https://github.com/faiz7077/taskforge",
  },
  {
    title: "codebase-rl-envs",
    href: "https://github.com/faiz7077/codebase-rl-envs",
    description:
      "ten RL environment tasks in Harbor format, built from bugs in three of my own codebases. Each has an issue report, a no-network Docker environment, hidden tests and an oracle check.",
    image: rlenvsImage,
    imageAlt: "codebase-rl-envs",
    technologies: ["Python", "Docker", "RL Environments", "Harbor", "Evals"],
    github: "https://github.com/faiz7077/codebase-rl-envs",
  },
  {
    title: "kalpa-voice-agent",
    href: "https://github.com/faiz7077/kalpa-voice-agent",
    description:
      "a voice agent in English and Hindi that speaks the reply while the LLM is still writing it, and stops when you interrupt. Includes a bench for time to first audio: 0.35 s on an open WebSocket.",
    image: voiceImage,
    imageAlt: "kalpa-voice-agent",
    technologies: ["Python", "WebSockets", "asyncio", "Voice AI", "Groq"],
    github: "https://github.com/faiz7077/kalpa-voice-agent",
  },
  {
    title: "agent-blueprints",
    href: "https://github.com/faiz7077/agent-blueprints",
    description:
      "two runnable agents: a support agent over your docs that routes between a cheap and a strong model and hands off when it should, and a pipeline that turns product events into qualified leads.",
    image: blueprintsImage,
    imageAlt: "agent-blueprints",
    technologies: ["Python", "RAG", "LLM Agents", "Evals", "PostHog", "HubSpot"],
    github: "https://github.com/faiz7077/agent-blueprints",
  },
  {
    title: "Cogent",
    href: "https://cogent-one.vercel.app/",
    description:
      "an autonomous terminal coding agent with an iterative agent loop, streaming LLM responses, and filesystem, shell, search & Git tools. Provider-agnostic (Anthropic, Gemini, Groq) with permission controls, persistent sessions and context compaction. The live link is a visual walkthrough of one run.",
    image: cogentImage,
    imageAlt: "Cogent",
    technologies: ["TypeScript", "Node.js", "Anthropic", "Gemini", "Groq", "LLM Agents"],
    github: "https://github.com/faiz7077/cogent",
    demo: "https://cogent-one.vercel.app/",
  },
  {
    title: "AI Link Analysis",
    href: "https://ai-link-analysis-sand.vercel.app/docs",
    description:
      "a FastAPI service that reads any public website and returns structured JSON: competitors, target search queries, SEO improvements, services and audience. Includes SSRF protection, rate limiting, caching and tests.",
    image: linkanalysisImage,
    imageAlt: "AI Link Analysis",
    technologies: ["Python", "FastAPI", "Gemini", "Structured Output"],
    github: "https://github.com/faiz7077/ai-link-analysis",
    demo: "https://ai-link-analysis-sand.vercel.app/docs",
  },
  {
    title: "PharmaCore",
    href: "https://pharmacore-sap-cap.onrender.com",
    description:
      "a pharmaceutical manufacturing and quality platform with purchasing, inventory, inspections, sales and batch recall tracing. The demo can take about a minute to wake up.",
    image: pharmacoreImage,
    imageAlt: "PharmaCore",
    technologies: ["Node.js", "SAP CAP", "Fiori", "OData", "Docker"],
    github: "https://github.com/faiz7077/pharmacore-sap-cap",
    demo: "https://pharmacore-sap-cap.onrender.com",
  },
  {
    title: "Opal",
    href: "https://opal-web-nine.vercel.app/",
    description:
      "a full-stack screen recording SaaS with a Next.js web app and Electron desktop client — record, manage and share videos with real-time cloud uploads, plus AI-powered transcription and summaries.",
    image: opalImage,
    imageAlt: "Opal",
    technologies: ["Next.js", "Electron", "Express.js", "PostgreSQL", "Socket.io", "OpenAI", "Cloudinary", "Clerk", "Stripe"],
    github: "https://github.com/faiz7077/Opal-web",
    demo: "https://opal-web-nine.vercel.app/",
  },
  {
    title: "Corinna AI",
    href: "https://corina-ai-ten.vercel.app/",
    description:
      "an AI-powered sales chatbot for real-time conversations, automated appointment booking, lead management and customizable chatbot workflows, with email marketing and plan-based features.",
    image: corinaImage,
    imageAlt: "Corinna AI",
    technologies: ["Next.js", "PostgreSQL", "OpenAI", "Stripe", "Clerk"],
    github: "https://github.com/faiz7077/Corinna",
    demo: "https://corina-ai-ten.vercel.app/",
  },
];

export default projects;
