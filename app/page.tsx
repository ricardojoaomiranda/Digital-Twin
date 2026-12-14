import { DigitalTwinChat } from "./components/digital-twin-chat";

export default function Home() {
  const journey = [
    {
      period: "2019 - Present",
      title: "Marketing Consultant",
      company: "Fujitsu Portugal",
      detail:
        "Leading strategic marketing initiatives and go-to-market execution inside a global, technology-first enterprise.",
    },
    {
      period: "2016 - 2019",
      title: "Marketing Manager",
      company: "Flawless Dreams",
      detail:
        "Built and executed growth-facing marketing plans with brand, campaign, and positioning ownership.",
    },
    {
      period: "2015",
      title: "Marketing Intern",
      company: "Caixa Geral de Depositos",
      detail:
        "Developed early foundations in enterprise communication and structured campaign operations.",
    },
  ];

  const portfolio = [
    {
      title: "AI-Powered Marketing Copilot",
      status: "Coming soon",
      summary:
        "An assistant to accelerate campaign strategy, audience insights, and messaging iterations.",
    },
    {
      title: "LLM Customer Assistant",
      status: "Coming soon",
      summary:
        "A customer-facing conversational product with secure API integrations and real-time responses.",
    },
    {
      title: "Agentic Campaign Automation",
      status: "Coming soon",
      summary:
        "Multi-agent workflow orchestration for planning, generating, and optimizing campaign assets.",
    },
  ];

  return (
    <div className="relative overflow-x-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-45" />
      <div className="pointer-events-none absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-[35rem] right-0 h-80 w-80 rounded-full bg-violet-500/20 blur-[120px]" />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col px-6 pb-24 pt-12 sm:px-10 lg:px-14">
        <section className="glass-edge relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="absolute right-6 top-6 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-200">
            Open to AI Engineering roles
          </div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-cyan-200/90">
            Ricardo Miranda
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Enterprise discipline.
            <span className="text-cyan-300"> Builder mindset.</span>
            <br />
            Marketing strategy meets AI engineering.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Marketing Consultant at Fujitsu Portugal with 6+ years in strategic
            brand and go-to-market execution, now transitioning into AI
            Engineering to design and ship LLM-powered products that create real
            business value.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="mailto:ricardojoaomiranda@gmail.com"
              className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Contact Me
            </a>{" "}
            <a
              href="https://www.linkedin.com/in/ricardo-jmiranda"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              LinkedIn Profile
            </a>{" "}
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="glass-edge rounded-2xl p-6 md:col-span-2">
            <h2 className="text-xl font-semibold text-white">About Me</h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              For years, I helped shape market positioning for a global tech
              organization. Working close to technology teams made one thing
              clear: the future belongs to people who can align business
              outcomes with intelligent systems and build them.
            </p>
            <p className="mt-4 leading-relaxed text-slate-300">
              In 2026, I expanded from strategic advisor to hands-on AI
              practitioner through intensive training in Python, NLP,
              transformers, LangChain, and vector databases, while actively
              building agentic workflows and full-stack AI products.
            </p>
          </article>

          <aside className="glass-edge rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white">Core Stack</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>Python and API Integrations</li>
              <li>NLP, LLMs and Transformers</li>
              <li>LangChain Applications</li>
              <li>Vector Databases (Pinecone)</li>
              <li>Claude Code and Agentic Workflows</li>
              <li>Enterprise Go-To-Market Context</li>
            </ul>
          </aside>
        </section>

        <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">Career Journey</h2>
          <div className="mt-6 space-y-5">
            {journey.map((role) => (
              <article
                key={`${role.company}-${role.period}`}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm uppercase tracking-[0.18em] text-cyan-200/90">
                    {role.period}
                  </p>
                  <p className="text-sm text-slate-400">{role.company}</p>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {role.title}
                </h3>
                <p className="mt-2 text-slate-300">{role.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="glass-edge rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-white">AI Transition</h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              This shift means I now move from AI strategy conversations into
              implementation: from defining an opportunity to shipping a
              prototype connected to real LLM APIs, authentication, and data
              layers.
            </p>
            <p className="mt-4 leading-relaxed text-slate-300">
              I bring a rare bridge profile: enterprise marketing and product
              positioning discipline plus modern AI engineering execution.
            </p>
          </article>

          <article className="glass-edge rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-white">Where I Add Value</h2>
            <ul className="mt-4 space-y-3 text-slate-300">
              <li>AI-powered marketing tools for strategy and operations</li>
              <li>LLM-based customer-facing assistants</li>
              <li>Campaign automation with AI agents</li>
              <li>Turning AI ideas into tested, working products</li>
            </ul>
          </article>
        </section>

        <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">
              Portfolio (Upcoming)
            </h2>
            <span className="rounded-full border border-violet-300/35 bg-violet-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-violet-200">
              Under active development
            </span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {portfolio.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-cyan-300/45"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-200/85">
                  {item.status}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        <DigitalTwinChat />

        <section className="mt-10 rounded-2xl border border-cyan-300/30 bg-gradient-to-r from-cyan-400/15 to-violet-500/15 p-8 text-center">
          <h2 className="text-2xl font-semibold text-white">
            Building at the intersection of business and AI.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            If your team needs someone who can connect strategy with working AI
            execution, I would love to collaborate.
          </p>
          <a
            href="mailto:ricardojoaomiranda@gmail.com"
            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Let&apos;s Talk
          </a>
        </section>
      </main>
    </div>
  );
}
