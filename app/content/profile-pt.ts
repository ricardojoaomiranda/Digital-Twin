import { profile, type Profile } from "./profile";

export const profilePt: Profile = {
  name: profile.name,
  headline: profile.headline,
  location: "Lisboa, Portugal",
  email: profile.email,
  linkedin: profile.linkedin,
  linkedinLabel: profile.linkedinLabel,

  summary: [
    "Profissional de tecnologia com forte orientação para o negócio, em transição para Forward Deployed Engineering, combinando mais de seis anos de experiência na Fujitsu Portugal com um foco técnico crescente em IA Generativa, aplicações baseadas em LLM e sistemas de Agentic AI.",
    "Desenvolvimento de competências práticas em Python, desenvolvimento de aplicações com LLM, RAG, bases de dados vetoriais, orquestração de agentes, MCP e desenvolvimento de software assistido por IA. Atualmente a aprofundar conhecimentos em arquitetura de IA empresarial, workflows de agentes duráveis, sistemas human-in-the-loop, avaliação, observabilidade e segurança de IA.",
    "Sólido conhecimento de contextos empresariais, comunicação com stakeholders e iniciativas orientadas para a tecnologia, com capacidade para traduzir desafios de negócio em soluções técnicas e aplicações práticas de IA.",
  ],

  about: [
    "Estou em transição para Forward Deployed Engineering, combinando mais de seis anos de experiência na Fujitsu Portugal com um foco técnico crescente em IA Generativa, aplicações baseadas em LLM e sistemas de Agentic AI.",
    "O meu percurso é em marketing numa organização tecnológica global, onde trabalhei em iniciativas de negócio, projetos digitais e comunicação focada em tecnologia. Esta experiência deu-me uma compreensão sólida de ambientes empresariais, das necessidades dos stakeholders e da importância de traduzir tecnologia complexa em valor de negócio tangível.",
    "Estou agora a aplicar essa perspetiva de negócio à engenharia de IA, desenvolvendo competências práticas em Python, LLMs, RAG, bases de dados vetoriais, LangChain, LangGraph, MCP e desenvolvimento de aplicações agênticas.",
    "Os meus interesses técnicos atuais incluem sistemas de IA empresariais, arquiteturas multiagente, workflows duráveis, sistemas human-in-the-loop, avaliação de IA, observabilidade, segurança e deployment na cloud.",
    "Interessa-me sobretudo a interseção entre negócio e engenharia: compreender desafios operacionais, identificar onde a IA pode criar valor e transformar essas oportunidades em soluções funcionais.",
  ],

  careerFocus: [
    "Forward Deployed Engineer (principal)",
    "AI Solutions Engineer",
    "Agentic AI Engineer",
    "Applied AI Engineer",
    "LLM Engineering",
  ],

  areasOfFocus: [
    "Forward Deployed Engineering",
    "Agentic AI empresarial",
    "LLM Engineering e RAG",
    "Arquitetura de soluções de IA",
    "IA aplicada e aplicações com IA",
  ],

  technicalSkills: [
    {
      title: "Forward Deployed Engineering e IA Empresarial",
      items: [
        "Levantamento de requisitos de negócio e técnicos",
        "Desenho e prototipagem de soluções de IA",
        "Tradução de problemas de negócio em soluções técnicas",
        "Conceitos de integração empresarial",
        "Workflows human-in-the-loop",
        "Conceitos de IA responsável, governance e segurança",
      ],
    },
    {
      title: "Agentic AI e Orquestração",
      items: [
        "LangGraph e LangChain",
        "OpenAI Agents SDK",
        "Claude Agent SDK e Deep Agents",
        "CrewAI e AutoGen",
        "Model Context Protocol (MCP)",
        "Sistemas multiagente e orquestração de agentes",
        "Estado, memória e desenho de workflows de agentes",
      ],
    },
    {
      title: "LLM Engineering",
      items: [
        "Python",
        "Large Language Models e Transformers",
        "APIs OpenAI, Anthropic e Gemini",
        "Retrieval-Augmented Generation (RAG)",
        "Bases de dados vetoriais e pesquisa semântica",
        "Pinecone",
        "Prompt e context engineering",
        "Conceitos de fine-tuning e QLoRA",
      ],
    },
    {
      title: "Desenvolvimento de Software AI-Native",
      items: [
        "Claude Code, Cursor e GitHub Copilot",
        "OpenAI Codex",
        "Workflows de desenvolvimento assistido por IA",
        "Subagentes e workflows de programação multiagente",
        "Integração de APIs e desenvolvimento full-stack de aplicações de IA",
      ],
    },
    {
      title: "Cloud, Deployment e Operações",
      items: [
        "AWS, incluindo Bedrock, Lambda e SageMaker",
        "Conceitos de AWS Bedrock AgentCore",
        "Docker e Terraform",
        "GitHub Actions",
        "Deployment de aplicações na cloud",
        "Langfuse e conceitos de avaliação e observabilidade de IA",
      ],
    },
  ],

  experience: [
    {
      company: "Fujitsu Portugal",
      title: "Marketing Consultant",
      period: "setembro de 2019 – junho de 2026",
      includeInCv: true,
      highlights: [
        "Contribuí para iniciativas de estratégia de marca, marketing digital e go-to-market numa organização tecnológica global.",
        "Apoiei projetos digitais, campanhas focadas em tecnologia e iniciativas de comunicação de negócio.",
        "Colaborei com stakeholders de negócio e técnicos, traduzindo conceitos tecnológicos complexos em comunicação clara orientada para o negócio.",
        "Ajudei a posicionar serviços e soluções tecnológicas em torno das necessidades dos clientes e do valor de negócio.",
        "Desenvolvi familiaridade com ambientes tecnológicos empresariais, iniciativas de transformação digital e desafios de negócio.",
      ],
    },
    {
      company: "Flawless Dreams",
      title: "Marketing Manager",
      period: "fevereiro de 2016 – fevereiro de 2019",
      includeInCv: false,
      highlights: [
        "Gestão de iniciativas de marketing, comunicação de marca e campanhas digitais.",
        "Coordenação de atividades de marketing e apoio a objetivos de desenvolvimento de negócio.",
      ],
    },
    {
      company: "Caixa Geral de Depósitos",
      title: "Estagiário",
      period: "fevereiro de 2015 – outubro de 2015",
      includeInCv: false,
      highlights: [
        "Apoio a atividades num contexto de banca e serviços financeiros.",
      ],
    },
  ],

  aiDevelopment: [
    {
      title: "IA Generativa e LLM Engineering",
      items: [
        "Python, NLP, LLMs e Transformers",
        "Aplicações baseadas em LLM e integrações de APIs",
        "Arquiteturas RAG, bases de dados vetoriais e recuperação semântica",
        "Prompt engineering e gestão de contexto",
        "Conceitos de fine-tuning e modelos open-source",
      ],
    },
    {
      title: "Agentic AI e Sistemas Empresariais",
      items: [
        "Frameworks de agentes e arquiteturas multiagente",
        "LangGraph, LangChain, MCP e orquestração de agentes",
        "Workflows duráveis, gestão de estado e padrões human-in-the-loop",
        "Integração de IA empresarial, gateways e camadas de contexto",
        "Segurança de IA, guardrails e IA responsável",
      ],
    },
    {
      title: "Desenvolvimento AI-Native e Produção",
      items: [
        "Claude Code, Cursor, Copilot e Codex",
        "Desenvolvimento de software assistido por IA e agêntico",
        "Avaliação, observabilidade e fiabilidade",
        "Conceitos de deployment na cloud, incluindo AWS Bedrock AgentCore",
        "Harness Engineering e ciclo de vida de desenvolvimento de software AI-native",
      ],
    },
  ],

  education: [
    {
      school: "Universidade Europeia",
      degree: "Executive Master em Marketing Digital",
      period: "2014–2016",
    },
    {
      school: "ISCTE – Instituto Universitário de Lisboa",
      degree: "Licenciatura em Gestão de Marketing",
      period: "2011–2014",
    },
  ],

  certifications: ["Google Ads Search Certification"],

  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Proficiência profissional completa" },
    { name: "Espanhol", level: "Proficiência profissional completa" },
  ],
};
