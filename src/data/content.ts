// ============================================================
// Single source of truth for sarveshk.dev
// Every fact about experience, projects, skills, and academics
// lives here. The CV, home, work and project pages all read
// from the SAME objects — drift is impossible.
// Ported verbatim from the old sarveshk-dev repo
// (src/content.ts, commit eb56409) plus the case-study
// narrative from the old sarveshk-landing repo
// (work/*/index.html, projects/index.html, commit 68fcea3).
// No new career facts were invented.
// ============================================================

export interface Evidence {
  key: string;
  text: string;
}

export interface Experience {
  id: string;
  className: "ai" | "infra" | "web";
  role: string;
  period: string;
  company: string;
  productLink?: { text: string; href: string };
  evidence: Evidence[];
  bullets: string[];
  chips: string[];
}

export interface CaseStudy {
  problem: string;
  approach: string;
  outcome: string;
}

export interface Project {
  id: string;
  icon: string;
  githubUrl: string;
  title: string;
  description: string;
  status?: string;
  caseStudy: CaseStudy;
  chips: string[];
  /** Extra detail from the old projects page; kept short and factual. */
  detail?: string;
  nextFocus?: string;
  /** 1–2 line outcome, shown directly under the title. */
  tldr: string;
}

export interface AcademicProject {
  name: string;
  description: string;
  tech: string;
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface SkillGroup {
  heading: string;
  items: string[];
  /** "core" = named in a case study, project, or Cisco role's work; "working" = in the skills list only. */
  tier: "core" | "working";
}

export interface SkillCategory {
  world: string;
  sub: string;
  className: "infra" | "ai";
  groups: SkillGroup[];
}

export interface SiteLinks {
  github: string;
  linkedin: string;
  email: string;
  resume: string;
}

export interface WorkCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  company: string;
  tags: string[];
  problem: string;
  contribution: string;
  enables: string;
  teamContext: string;
  /** 1–2 line outcome, shown directly under the title. */
  tldr: string;
  /** Before → after change, using only facts already on this page. No invented numbers. */
  outcome: string;
}

export interface SiteContent {
  profile: {
    name: string;
    role: string;
    headline: string;
    intro: string;
    location: string;
    principles: { title: string; text: string; link?: { text: string; href: string } }[];
    timeline: { period: string; label: string }[];
  };
  experience: Experience[];
  workCaseStudies: WorkCaseStudy[];
  projects: Project[];
  academic: AcademicProject[];
  education: Education[];
  skills: SkillCategory[];
  links: SiteLinks;
}

export const content: SiteContent = {
  profile: {
    name: "Sarvesh Karandikar",
    role: "Senior Software Engineer, Cisco",
    headline: "I build infrastructure for AI agents.",
    intro:
      "At Cisco, I build tools and services for AI agents, drawing on experience in cloud networking and platform engineering.",
    location: "San Jose, CA",
    principles: [
      {
        title: "Make boundaries explicit.",
        text: "The AgentCore integration separates orchestration from sandbox execution. That isolation also introduces coordination between the runtime and the services managing it.",
        link: { text: "See the AI Canvas case study", href: "#ai-canvas" },
      },
      {
        title: "Treat state as part of the design.",
        text: "My session-management work uses Redis and Temporal to coordinate tasks. When requests overlap, session ownership matters as much as the request handler.",
        link: { text: "See how session state works in AI Canvas", href: "#ai-canvas" },
      },
      {
        title: "Exercise the disruption path.",
        text: "Test what happens when things fail. The disruption path — an orchestrator stopping mid-query — is where session continuity is actually proven.",
        link: { text: "The example, in the AI Canvas case study", href: "#ai-canvas" },
      },
    ],
    timeline: [
      { period: "2020—23", label: "Cloud networking" },
      { period: "2023—25", label: "Platform engineering" },
      { period: "2025—now", label: "AI agent infrastructure" },
    ],
  },

  links: {
    github: "https://github.com/sarvesh1karandikar",
    linkedin: "https://www.linkedin.com/in/sarveshkarandikar/",
    email: "sarvesh1karandikar@gmail.com",
    resume: "/resume/sarvesh-karandikar.pdf",
  },

  experience: [
    {
      id: "ai-canvas",
      className: "ai",
      role: "Senior Software Engineer — AI Canvas",
      period: "Oct 2025 — present",
      company: "Cisco Systems",
      productLink: {
        text: "AI Canvas",
        href: "https://blogs.cisco.com/ai/ai-canvas-controlled-availability",
      },
      evidence: [
        { key: "SHIPPED", text: "Multimodal deep agents — vision, docs, network captures" },
        { key: "PLATFORM", text: "Self-serve partner SDK + MCP server registration" },
        { key: "PIPELINE", text: "gRPC → S3 streaming file pipeline, SSRF-guarded" },
      ],
      bullets: [
        "Built multimodal Canvas Deep Agent — reasons over images, documents, and network captures across fast and plan-execute modes.",
        "Designed a secure file pipeline: gRPC → presigned S3 streaming (SSRF-guarded), Redis manifest store, MCP file-reader tooling.",
        "Own the Knowledge-Base SDK and skill/MCP-server registration powering self-serve partner onboarding.",
      ],
      chips: ["Claude Agent SDK", "MCP", "Python", "gRPC", "Redis", "AWS"],
    },
    {
      id: "nexus-dashboard",
      className: "infra",
      role: "Software Engineer — Nexus Dashboard",
      period: "Nov 2023 — Sep 2025",
      company: "Cisco Systems",
      productLink: {
        text: "Nexus Dashboard",
        href: "https://www.cisco.com/c/en/us/products/data-center-analytics/nexus-dashboard/index.html",
      },
      evidence: [
        { key: "BUILT", text: "K8s PKI certificate management system" },
        { key: "SHIPPED", text: "Java leader-election framework (SPI-based)" },
        { key: "INTEGRATED", text: "External CA onboarding for XE/XR devices" },
      ],
      bullets: [
        "Designed a Certificate Management System for automated CA creation and secure signing across Kubernetes communications.",
        "Enhanced external-CA integration to onboard Cisco XE/XR devices; built an agent-based Postgres/TSDB management interface.",
        "Implemented an SPI-based Java leader-election framework for active-standby configurations.",
      ],
      chips: ["Java", "Go", "Kubernetes", "Postgres", "PKI"],
    },
    {
      id: "cloud-network-controller",
      className: "infra",
      role: "Software Engineer — Cloud Network Controller",
      period: "Jul 2020 — Oct 2023",
      company: "Cisco Systems",
      productLink: {
        text: "Cloud Network Controller",
        href: "https://www.cisco.com/c/en/us/solutions/data-center-virtualization/application-centric-infrastructure/cloud-network-controller.html",
      },
      evidence: [
        { key: "MULTI-CLOUD", text: "GCP integration + AWS + Azure ACI" },
        { key: "SECURITY", text: "L4–L7 config-drift detection engine" },
        { key: "IaC", text: "Terraform resource collection → graph DB" },
      ],
      bullets: [
        "Integrated GCP into the ACI model-based cloud-networking solution for multi-cloud compatibility and scale.",
        "Built config-drift security detection across L4–L7 service chains and a Terraform collection service feeding a unified graph database.",
        "Created a firewall-configuration analysis service using Binary Decision Diagrams to assess connectivity and traffic flows.",
      ],
      chips: ["Python", "Terraform", "GCP", "AWS", "Azure", "Dgraph"],
    },
    {
      id: "wordpress",
      className: "web",
      role: "WordPress Developer",
      period: "2019 — 2020",
      company: "USC Supply Chain",
      evidence: [
        { key: "BUILT", text: "Custom themes, plugins, and client sites" },
        { key: "STACK", text: "PHP · JavaScript · MySQL · REST APIs" },
      ],
      bullets: [
        "Developed and maintained WordPress sites with custom themes and plugins for university supply-chain projects.",
        "Built REST API integrations connecting WordPress to backend inventory and logistics systems.",
        "Managed hosting, deployments, and performance optimization across multiple client sites.",
      ],
      chips: ["WordPress", "PHP", "JavaScript", "MySQL", "REST APIs"],
    },
    {
      id: "circlelink",
      className: "infra",
      role: "ML Engineer Intern",
      period: "2019 — 2020",
      company: "Circle Link (fintech)",
      evidence: [
        { key: "ML", text: "NER + OCR/MICR fine-tuning for loan documents" },
      ],
      bullets: [
        "Built NER models classifying entities in loan documents with Elasticsearch indexing; fine-tuned OCR/MICR check recognition.",
      ],
      chips: ["Python", "NLP", "Elasticsearch", "OCR"],
    },
  ],

  workCaseStudies: [
    {
      id: "ai-canvas",
      title: "AI Canvas",
      subtitle: "Running agents in isolated sandboxes.",
      period: "Oct 2025 — present",
      company: "Cisco",
      tags: ["AgentCore", "Redis", "Temporal", "Containers"],
      problem:
        "Sandbox execution separates the agent runtime from orchestration and session state. Those boundaries need coordination when requests overlap or an orchestrator stops.",
      contribution:
        "I built the AgentCore management integration and the sandbox image, and worked on the orchestrator's session management and distributed task coordination using Redis and Temporal. The wider AI Canvas platform and architecture were shared team work.",
      enables:
        "The integration and image support isolated agent execution, with session coordination managed by the surrounding runtime services.",
      teamContext:
        "Scope: I built the AgentCore management integration and the sandbox image, and worked on session management with Redis and Temporal; the wider AI Canvas platform and architecture were shared team work. I checked the disruption path by terminating orchestrator pods during active queries and examining session continuity and routing across instances.",
      tldr:
        "Agents now run in isolated sandboxes with coordinated sessions — and partners onboard themselves instead of waiting on the team.",
      outcome:
        "Before, agent execution shared the runtime with orchestration, so an overlapping request or a stopped orchestrator could break session continuity. Now agents run in isolated sandboxes coordinated through Redis and Temporal, multimodal deep agents reason over images, documents, and network captures, partners onboard themselves through the Knowledge-Base SDK and MCP-server registration, and files move through a secure gRPC → presigned-S3 pipeline.",
    },
    {
      id: "nexus-dashboard",
      title: "Nexus Dashboard",
      subtitle: "Secure service coordination.",
      period: "Nov 2023 — Sep 2025",
      company: "Cisco",
      tags: ["Kubernetes", "Java", "PKI", "Postgres"],
      problem:
        "Without trusted communications between services and a shared way to coordinate active and standby instances, a certificate expiring or a takeover going wrong can break cluster communication and block device onboarding.",
      contribution:
        "I worked on Kubernetes certificate management and external certificate authority integration for XE/XR device onboarding. I also implemented an SPI-based Java leader-election framework for active–standby configurations.",
      enables:
        "Certificate automation supports CA creation, service signing, and external-CA onboarding. The reusable framework provides a coordination mechanism for services choosing an active instance.",
      teamContext:
        "Scope: certificate management, external-CA integration, and the leader-election framework, contributed within the Nexus Dashboard team; the broader product was built by the wider team.",
      tldr:
        "Cluster communication stays trusted automatically — certificates, signing, and leader election are handled by the system, not by hand.",
      outcome:
        "Before, a certificate expiring or a takeover going wrong could break cluster communication and block device onboarding. Now certificate creation and signing are automated across Kubernetes communications, external certificate authorities onboard Cisco XE/XR devices, and a Java leader-election framework coordinates active–standby instances.",
    },
    {
      id: "cloud-network-controller",
      title: "Cloud Network Controller (Cloud APIC)",
      subtitle: "Mapping cloud network connections.",
      period: "Jul 2020 — Oct 2023",
      company: "Cisco",
      tags: ["Python", "Terraform", "Dgraph", "Cloud networking"],
      problem:
        "Cloud configuration drifts and resources multiply across providers. Without a model that represents cloud resources and their relationships, misconfigurations are hard to find and connectivity is hard to reason about.",
      contribution:
        "I built the Terraform collection service as part of the cloud networking work. It fed collected configuration into Dgraph, representing resources and their relationships in the broader network model.",
      enables:
        "The graph makes collected configuration available to the broader network model for analysis alongside relationships between resources.",
      teamContext:
        "Scope: the Terraform collection service feeding the graph database, contributed to the Cloud Network Controller product built by the wider team.",
      tldr:
        "Cloud configuration becomes a queryable graph — drift and connectivity problems are visible instead of guessed at.",
      outcome:
        "Before, configuration drifted across providers and misconfigurations were hard to find, because nothing represented cloud resources and their relationships. Now Terraform collection feeds resources and relationships into a graph database, config drift is detected across L4–L7 service chains, and a firewall-configuration analysis service assesses connectivity and traffic flows.",
    },
  ],

  projects: [
    {
      id: "1dotdev",
      icon: "◉",
      githubUrl: "https://github.com/sarvesh1karandikar/1DotDev",
      title: "1DotDev",
      description: "A WhatsApp-native assistant with user-specific history, remembered facts, notes, and reminders.",
      status: "Built and in use",
      chips: ["Node.js", "SQLite", "WhatsApp Cloud API"],
      caseStudy: {
        problem: "Bring everyday assistant tasks into an existing messaging interface while keeping each user's state separate.",
        approach: "Built a Node.js webhook bridge with signature verification, sender allowlists, command routing, SQLite persistence, and scheduled reminders.",
        outcome: "Before, everyday assistant tasks in WhatsApp had no memory — every message started from scratch. Now the assistant keeps per-user history, notes, remembered facts, and reminders, so it can pick up where the last conversation left off.",
      },
      detail:
        "The public source includes the webhook handler, command modules, database schema, and deployment documentation.",
      nextFocus: "Durable message processing, duplicate-delivery handling, restart recovery, and isolation tests.",
      tldr: "Everyday assistant tasks in WhatsApp — with memory that persists between chats.",
    },
    {
      id: "ai-systems-radar",
      icon: "◎",
      githubUrl: "https://github.com/sarvesh1karandikar/ai-radar",
      title: "AI Systems Radar",
      description: "An automated reading digest that collects, deduplicates, groups, and ranks AI systems news and research.",
      status: "Running on a schedule",
      chips: ["TypeScript", "TF-IDF", "Node.js", "GitHub Actions"],
      caseStudy: {
        problem: "Turn a scattered set of research feeds, engineering blogs, and community signals into a manageable reading list.",
        approach: "Built source adapters, freshness filters, TF-IDF similarity, clustering, diversity-aware selection, and scheduled publishing without an LLM dependency.",
        outcome: "Before, AI systems reading was scattered across research feeds, engineering blogs, and community signals. Now one attributed, dated digest is published on a schedule, ranked with TF-IDF similarity and diversity-aware selection — no LLM in the loop.",
      },
      detail:
        "The public source includes scoring tests, source configuration, and the scheduled publishing workflow.",
      nextFocus: "Evaluate relevance and diversity against a small human-reviewed reading set.",
      tldr: "One ranked digest of AI systems reading, published on a schedule — without an LLM.",
    },
  ],

  academic: [
    {
      name: "DCGAN Image Synthesis",
      description: "Generative adversarial net, CIFAR-10",
      tech: "TensorFlow",
    },
    {
      name: "FAQ Chatbot (LLaMA 2-7B)",
      description: "Local RAG over PDFs",
      tech: "Python · LLaMA",
    },
    {
      name: "CIFAR-10 Classifier",
      description: "CNN, ~75% test accuracy",
      tech: "TensorFlow",
    },
    {
      name: "LSTM Text Generator",
      description: "From-scratch NumPy RNN/LSTM",
      tech: "NumPy",
    },
    {
      name: "Satellite Road Detection",
      description: "Classical CV road extraction",
      tech: "MATLAB",
    },
    {
      name: "Offspring Face GAN",
      description: "Conditional face generation",
      tech: "TensorFlow",
    },
  ],

  education: [
    {
      school: "University of Southern California",
      degree: "MS, Computer Science",
      year: "2020",
    },
    {
      school: "SRM Institute of Science and Technology",
      degree: "BTech, Computer Science & Engineering",
      year: "2019",
    },
  ],

  skills: [
    {
      world: "Backend & Infrastructure",
      sub: "Cloud networking and platform engineering — I build the Kubernetes, certificate, and multi-cloud systems that services run on.",
      className: "infra",
      groups: [
        {
          heading: "Languages",
          items: ["Go", "Java", "Python"],
          tier: "core",
        },
        {
          heading: "Orchestration",
          items: ["Kubernetes"],
          tier: "core",
        },
        {
          heading: "Cloud · Data",
          items: [
            "AWS",
            "Azure",
            "GCP",
            "Terraform",
            "Dgraph",
            "Postgres",
          ],
          tier: "core",
        },
        {
          heading: "Languages",
          items: ["C++"],
          tier: "working",
        },
        {
          heading: "Orchestration",
          items: ["Docker", "OCI", "Stacker"],
          tier: "working",
        },
        {
          heading: "APIs",
          items: ["GraphQL"],
          tier: "working",
        },
      ],
    },
    {
      world: "AI & Machine Learning",
      sub: "Agent runtimes, MCP servers, and retrieval — the pieces that let agents act on real systems.",
      className: "ai",
      groups: [
        {
          heading: "Agents · LLM",
          items: ["Claude Agent SDK", "MCP"],
          tier: "core",
        },
        {
          heading: "Data & transport",
          items: ["gRPC", "Redis"],
          tier: "core",
        },
        {
          heading: "Agents · LLM",
          items: ["RAG", "Bedrock"],
          tier: "working",
        },
        {
          heading: "Frameworks",
          items: ["TensorFlow", "PyTorch", "NumPy", "Pandas", "NLTK"],
          tier: "working",
        },
      ],
    },
  ],
};
