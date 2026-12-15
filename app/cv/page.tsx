import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { profile, type SkillGroup } from "../content/profile";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: "Ricardo Miranda - CV",
  description: `CV of ${profile.name}, ${profile.headline}.`,
};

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

export default function CvPage() {
  return (
    <div className="cv-page flex-1 bg-slate-200 px-4 py-8 text-slate-700 sm:py-12">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="text-sm font-semibold text-slate-600 transition hover:text-slate-900"
        >
          ← Back to site
        </Link>
        <PrintButton />
      </div>

      <article className="cv-sheet mx-auto max-w-[210mm] bg-white px-8 py-10 shadow-xl sm:px-14 sm:py-12">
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

        <CvSection title="Professional Summary">
          <div className="space-y-2 text-[12.5px] leading-relaxed">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <span className="font-semibold text-slate-900">Career focus: </span>
              {profile.careerFocus.join(" · ")}
            </p>
          </div>
        </CvSection>

        <CvSection title="Technical Skills">
          <SkillGroups groups={profile.technicalSkills} />
        </CvSection>

        <CvSection title="Professional Experience">
          <div className="space-y-4">
            {profile.experience.map((role) => (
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

        <CvSection title="AI & Technical Development">
          <SkillGroups groups={profile.aiDevelopment} />
        </CvSection>

        <div className="grid gap-x-8 sm:grid-cols-3 print:grid-cols-3">
          <CvSection title="Education">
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

          <CvSection title="Certifications">
            <ul className="space-y-1 text-[12.5px]">
              {profile.certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CvSection>

          <CvSection title="Languages">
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
