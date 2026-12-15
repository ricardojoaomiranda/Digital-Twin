import Link from "next/link";
import type { ReactNode } from "react";
import type { Profile, SkillGroup } from "../content/profile";
import { PrintButton } from "./print-button";

export type CvLabels = {
  lang: string;
  backToSite: string;
  download: string;
  summary: string;
  careerFocus: string;
  technicalSkills: string;
  experience: string;
  aiDevelopment: string;
  education: string;
  certifications: string;
  languages: string;
};

export const cvLabelsEn: CvLabels = {
  lang: "en",
  backToSite: "← Back to site",
  download: "Download PDF",
  summary: "Professional Summary",
  careerFocus: "Career focus",
  technicalSkills: "Technical Skills",
  experience: "Professional Experience",
  aiDevelopment: "AI & Technical Development",
  education: "Education",
  certifications: "Certifications",
  languages: "Languages",
};

export const cvLabelsPt: CvLabels = {
  lang: "pt-PT",
  backToSite: "← Voltar ao site",
  download: "Descarregar PDF",
  summary: "Resumo Profissional",
  careerFocus: "Foco de carreira",
  technicalSkills: "Competências Técnicas",
  experience: "Experiência Profissional",
  aiDevelopment: "IA e Desenvolvimento Técnico",
  education: "Formação Académica",
  certifications: "Certificações",
  languages: "Idiomas",
};

const languageVersions = [
  { lang: "en", label: "EN", href: "/cv" },
  { lang: "pt-PT", label: "PT", href: "/cv/pt" },
];

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section mt-6">
      <h2 className="border-b border-slate-300 pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-800">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="space-y-2">
      {groups.map((group) => (
        <p key={group.title} className="cv-avoid-break text-[12.5px] leading-relaxed">
          <span className="font-semibold text-slate-900">{group.title}: </span>
          {group.items.join(" · ")}
        </p>
      ))}
    </div>
  );
}

export function CvDocument({ profile, labels }: { profile: Profile; labels: CvLabels }) {
  return (
    <div className="cv-page flex-1 bg-slate-200 px-4 py-8 text-slate-700 sm:py-12">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="text-sm font-semibold text-slate-600 transition hover:text-slate-900"
        >
          {labels.backToSite}
        </Link>
        <div className="flex items-center gap-3">
          <nav className="flex rounded-full bg-white p-1 text-xs font-semibold shadow-sm">
            {languageVersions.map((version) => (
              <Link
                key={version.href}
                href={version.href}
                aria-current={version.lang === labels.lang ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 transition ${
                  version.lang === labels.lang
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {version.label}
              </Link>
            ))}
          </nav>
          <PrintButton label={labels.download} />
        </div>
      </div>

      <article
        lang={labels.lang}
        className="cv-sheet mx-auto max-w-[210mm] bg-white px-8 py-10 shadow-xl sm:px-14 sm:py-12"
      >
        <header>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-800">
            {profile.headline}
          </p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-slate-600">
            <span>{profile.location}</span>
            <span aria-hidden>|</span>
            <a href={`mailto:${profile.email}`} className="hover:text-cyan-800">
              {profile.email}
            </a>
            <span aria-hidden>|</span>
            <a href={profile.linkedin} className="hover:text-cyan-800">
              {profile.linkedinLabel}
            </a>
          </p>
        </header>

        <CvSection title={labels.summary}>
          <div className="space-y-2 text-[12.5px] leading-relaxed">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <span className="font-semibold text-slate-900">{labels.careerFocus}: </span>
              {profile.careerFocus.join(" · ")}
            </p>
          </div>
        </CvSection>

        <CvSection title={labels.technicalSkills}>
          <SkillGroups groups={profile.technicalSkills} />
        </CvSection>

        <CvSection title={labels.experience}>
          <div className="space-y-4">
            {profile.experience.filter((role) => role.includeInCv).map((role) => (
              <div key={`${role.company}-${role.period}`}>
                <div className="cv-keep-with-next">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[14px] font-bold uppercase tracking-wide text-slate-900">
                      {role.company}
                    </h3>
                    <p className="text-[12px] text-slate-500">{role.period}</p>
                  </div>
                  <p className="text-[12.5px] font-semibold text-cyan-800">{role.title}</p>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed marker:text-slate-400">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="cv-avoid-break">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CvSection>

        <CvSection title={labels.aiDevelopment}>
          <SkillGroups groups={profile.aiDevelopment} />
        </CvSection>

        <div className="grid gap-x-8 sm:grid-cols-3 print:grid-cols-3">
          <CvSection title={labels.education}>
            <ul className="space-y-2 text-[12.5px]">
              {profile.education.map((item) => (
                <li key={item.school} className="cv-avoid-break">
                  <p className="font-semibold text-slate-900">{item.school}</p>
                  <p>{item.degree}</p>
                  <p className="text-slate-500">{item.period}</p>
                </li>
              ))}
            </ul>
          </CvSection>

          <CvSection title={labels.certifications}>
            <ul className="space-y-1 text-[12.5px]">
              {profile.certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CvSection>

          <CvSection title={labels.languages}>
            <ul className="space-y-1 text-[12.5px]">
              {profile.languages.map((item) => (
                <li key={item.name}>
                  <span className="font-semibold text-slate-900">{item.name}</span> —{" "}
                  {item.level}
                </li>
              ))}
            </ul>
          </CvSection>
        </div>
      </article>
    </div>
  );
}
