export type SkillGroup = {
  title: string;
  items: string[];
};

export type Role = {
  company: string;
  title: string;
  period: string;
  highlights: string[];
  includeInCv: boolean;
};

export const profile = {
  name: "Ricardo Miranda",
  headline: "Forward Deployed Engineer | Agentic AI | LLM Engineering",
  location: "Lisbon, Portugal",
  email: "ricardojoaomiranda@gmail.com",
  linkedin: "https://www.linkedin.com/in/ricardojmiranda",
  linkedinLabel: "linkedin.com/in/ricardojmiranda",

  summary: [
    "Business-oriented technology professional transitioning into Forward Deployed Engineering, combining over six years of experience at Fujitsu Portugal with a growing technical focus on Generative AI, LLM applications and Agentic AI systems.",
    "Building practical capabilities in Python, LLM application development, RAG, vector databases, agent orchestration, MCP and AI-powered software development. Currently expanding knowledge of enterprise AI architecture, durable agent workflows, human-in-the-loop systems, evaluation, observability and AI security.",
    "Brings a strong understanding of business environments, stakeholder communication and technology-driven initiatives, with the ability to translate business challenges into technical solutions and practical AI applications.",
  ],

  about: [
    "I'm transitioning into Forward Deployed Engineering, combining over six years of experience at Fujitsu Portugal with a growing technical focus on Generative AI, LLM applications and Agentic AI systems.",
    "My background is in marketing within a global technology organisation, where I worked across business initiatives, digital projects and technology-focused communication. This experience gave me a strong understanding of enterprise environments, stakeholder needs and the importance of translating complex technology into tangible business value.",
    "I'm now applying that business perspective to AI engineering, developing practical capabilities in Python, LLMs, RAG, vector databases, LangChain, LangGraph, MCP and agentic application development.",
    "My current technical interests include enterprise AI systems, multi-agent architectures, durable workflows, human-in-the-loop systems, AI evaluation, observability, security and cloud deployment.",
    "I'm particularly interested in the intersection of business and engineering: understanding operational challenges, identifying where AI can create value, and turning those opportunities into working solutions.",
  ],

  careerFocus: [
    "Forward Deployed Engineer (Primary)",
    "AI Solutions Engineer",
    "Agentic AI Engineer",
    "Applied AI Engineer",
    "LLM Engineering",
  ],

  areasOfFocus: [
    "Forward Deployed Engineering",
    "Enterprise Agentic AI",
    "LLM Engineering and RAG",
    "AI Solutions Architecture",
    "Applied AI and AI-powered applications",
  ],

  technicalSkills: [
    {
      title: "Forward Deployed Engineering & Enterprise AI",
      items: [
        "Business and technical requirements discovery",
        "AI solution design and prototyping",
        "Business-to-technical problem translation",
        "Enterprise integration concepts",
        "Human-in-the-loop workflows",
        "Responsible AI, governance and security concepts",
      ],
    },
    {
      title: "Agentic AI & Orchestration",
      items: [
        "LangGraph and LangChain",
        "OpenAI Agents SDK",
        "Claude Agent SDK and Deep Agents",
        "CrewAI and AutoGen",
        "Model Context Protocol (MCP)",
        "Multi-agent systems and agent orchestration",
        "Agent state, memory and workflow design",
      ],
    },
    {
      title: "LLM Engineering",
      items: [
        "Python",
        "Large Language Models and Transformers",
        "OpenAI, Anthropic and Gemini APIs",
        "Retrieval-Augmented Generation (RAG)",
        "Vector databases and semantic search",
        "Pinecone",
        "Prompt and context engineering",
        "Fine-tuning concepts and QLoRA",
      ],
    },
    {
      title: "AI-Native Software Development",
      items: [
        "Claude Code, Cursor and GitHub Copilot",
        "OpenAI Codex",
        "AI-assisted development workflows",
        "Subagents and multi-agent coding workflows",
        "API integration and full-stack AI application development",
      ],
    },
    {
      title: "Cloud, Deployment & Operations",
      items: [
        "AWS, including Bedrock, Lambda and SageMaker",
        "AWS Bedrock AgentCore concepts",
        "Docker and Terraform",
        "GitHub Actions",
        "Cloud application deployment",
        "Langfuse, AI evaluation and observability concepts",
      ],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      company: "Fujitsu Portugal",
      title: "Marketing Consultant",
      period: "September 2019 – June 2026",
      includeInCv: true,
      highlights: [
        "Contributed to brand strategy, digital marketing and go-to-market initiatives within a global technology organisation.",
        "Supported digital projects, technology-focused campaigns and business communication initiatives.",
        "Collaborated with business and technical stakeholders, translating complex technology concepts into clear business-facing communication.",
        "Helped position technology services and solutions around customer needs and business value.",
        "Developed familiarity with enterprise technology environments, digital transformation initiatives and business challenges.",
      ],
    },
    {
      company: "Flawless Dreams",
      title: "Marketing Manager",
      period: "February 2016 – February 2019",
      includeInCv: false,
      highlights: [
        "Managed marketing initiatives, brand communication and digital campaigns.",
        "Coordinated marketing activities and supported business development objectives.",
      ],
    },
    {
      company: "Caixa Geral de Depósitos",
      title: "Intern",
      period: "February 2015 – October 2015",
      includeInCv: false,
      highlights: [
        "Supported activities within a banking and financial services environment.",
      ],
    },
  ] satisfies Role[],

  aiDevelopment: [
    {
      title: "Generative AI & LLM Engineering",
      items: [
        "Python, NLP, LLMs and Transformers",
        "LLM-powered applications and API integrations",
        "RAG architectures, vector databases and semantic retrieval",
        "Prompt engineering and context management",
        "Fine-tuning concepts and open-source models",
      ],
    },
    {
      title: "Agentic AI & Enterprise Systems",
      items: [
        "Agent frameworks and multi-agent architectures",
        "LangGraph, LangChain, MCP and agent orchestration",
        "Durable workflows, state management and human-in-the-loop patterns",
        "Enterprise AI integration, gateways and context layers",
        "AI security, guardrails and responsible AI",
      ],
    },
    {
      title: "AI-Native Development & Production",
      items: [
        "Claude Code, Cursor, Copilot and Codex",
        "AI-assisted and agentic software development",
        "Evaluation, observability and reliability",
        "Cloud deployment concepts, including AWS Bedrock AgentCore",
        "Harness Engineering and AI-native software development lifecycle",
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      school: "Universidade Europeia",
      degree: "Executive Master in Digital Marketing",
      period: "2014–2016",
    },
    {
      school: "ISCTE – University Institute of Lisbon",
      degree: "Bachelor's Degree in Marketing Management",
      period: "2011–2014",
    },
  ],

  certifications: ["Google Ads Search Certification"],

  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Full Professional Proficiency" },
    { name: "Spanish", level: "Full Professional Proficiency" },
  ],
};

export type Profile = typeof profile;

function bulletList(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function skillGroupsToText(groups: SkillGroup[]): string {
  return groups
    .map((group) => `${group.title}:\n${bulletList(group.items)}`)
    .join("\n\n");
}

export function profileAsPromptContext(): string {
  const experience = profile.experience
    .map(
      (role) =>
        `${role.title} at ${role.company} (${role.period}):\n${bulletList(role.highlights)}`,
    )
    .join("\n\n");

  const education = profile.education
    .map((item) => `- ${item.degree}, ${item.school} (${item.period})`)
    .join("\n");

  const languages = profile.languages
    .map((item) => `- ${item.name}: ${item.level}`)
    .join("\n");

  return [
    `Name: ${profile.name}`,
    `Headline: ${profile.headline}`,
    `Location: ${profile.location}`,
    `Email: ${profile.email}`,
    `LinkedIn: ${profile.linkedinLabel}`,
    `## Professional summary\n${profile.summary.join("\n\n")}`,
    `## About (in Ricardo's own words)\n${profile.about.join("\n\n")}`,
    `## Career focus\n${bulletList(profile.careerFocus)}`,
    `## Areas of focus\n${bulletList(profile.areasOfFocus)}`,
    `## Technical skills\n${skillGroupsToText(profile.technicalSkills)}`,
    `## Professional experience\n${experience}`,
    `## AI & technical development\n${skillGroupsToText(profile.aiDevelopment)}`,
    `## Education\n${education}`,
    `## Certifications\n${bulletList(profile.certifications)}`,
    `## Languages\n${languages}`,
  ].join("\n\n");
}
