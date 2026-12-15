import Link from "next/link";
import { DigitalTwinChat } from "./components/digital-twin-chat";
import { profile, type SkillGroup } from "./content/profile";

const portfolio = [
  {
    title: "Career Digital Twin",
    status: "Live on this site",
    summary:
      "An LLM assistant grounded in my professional profile, built with Next.js and served through OpenRouter.",
  },
  {
    title: "Enterprise Agentic Workflow",
    status: "Coming soon",
    summary:
      "A durable multi-agent workflow with LangGraph, MCP tool access and human-in-the-loop approval steps.",
  },
  {
    title: "RAG Knowledge Assistant",
    status: "Coming soon",
    summary:
      "Retrieval-augmented assistant over business documents with vector search, evaluation and observability.",
  },
];

function SkillGroupCard({ group }: { group: SkillGroup }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-200">
        {group.title}
      </h3>
      <ul className="mt-3 space-y-2 text-sm text-slate-300">
        {group.items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Home() {
  const [primaryFocus, ...otherFocus] = profile.careerFocus;

  return (
    <div className="relative overflow-x-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-45" />
      <div className="pointer-events-none absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-[35rem] right-0 h-80 w-80 rounded-full bg-violet-500/20 blur-[120px]" />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col px-6 pb-24 pt-12 sm:px-10 lg:px-14">
        <section className="glass-edge relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-200 sm:absolute sm:right-6 sm:top-6 sm:mb-0">
            Open to Forward Deployed Engineering roles
          </div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-cyan-200/90">
            {profile.name} · {profile.location}
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Business fluency.
            <span className="text-cyan-300"> Engineering execution.</span>
            <br />
            AI deployed where the work happens.
          </h1>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.summary[0]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Contact Me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              LinkedIn Profile
            </a>
            <Link
              href="/cv"
              className="rounded-full border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              Download CV
            </Link>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="glass-edge rounded-2xl p-6 sm:p-8 md:col-span-2">
            <h2 className="text-2xl font-semibold text-white">About Me</h2>
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}
          </article>

          <aside className="flex flex-col gap-6">
            <div className="glass-edge rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-white">Career Focus</h2>
              <p className="mt-4 rounded-xl border border-cyan-300/40 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-100">
                {primaryFocus}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {otherFocus.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>

            <div className="glass-edge rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-white">Areas of Focus</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.areasOfFocus.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-violet-300/35 bg-violet-400/10 px-3 py-1 text-xs text-violet-100"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">Technical Skills</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {profile.technicalSkills.map((group) => (
              <SkillGroupCard key={group.title} group={group} />
            ))}
          </div>
        </section>

        <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">Career Journey</h2>
          <div className="mt-6 space-y-5">
            {profile.experience.map((role) => (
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
                <ul className="mt-3 space-y-2 text-slate-300">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan-300/70" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-white">
            AI &amp; Technical Development
          </h2>
          <p className="mt-3 max-w-3xl text-slate-300">{profile.summary[1]}</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {profile.aiDevelopment.map((group) => (
              <SkillGroupCard key={group.title} group={group} />
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="glass-edge rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white">Education</h2>
            <ul className="mt-4 space-y-4">
              {profile.education.map((item) => (
                <li key={item.school}>
                  <p className="font-semibold text-white">{item.school}</p>
                  <p className="text-sm text-slate-300">{item.degree}</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-cyan-200/80">
                    {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </article>

          <article className="glass-edge rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white">Certifications</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {profile.certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="glass-edge rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white">Languages</h2>
            <ul className="mt-4 space-y-3">
              {profile.languages.map((item) => (
                <li key={item.name}>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-slate-300">{item.level}</p>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">Portfolio</h2>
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
            Turning business challenges into working AI solutions.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            {profile.summary[2]}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Let&apos;s Talk
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              {profile.linkedinLabel}
            </a>
            <Link
              href="/cv"
              className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              Download CV
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
