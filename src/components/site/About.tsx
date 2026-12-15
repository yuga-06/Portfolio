import { useState } from "react";

import { education, experience, profile, skills } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./SectionHeading";

const tabs = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function About() {
  const [tab, setTab] = useState<TabId>("skills");

  return (
    <section id="about" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="About Me" title="Curious by nature, careful by habit." />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { value: `${skills.length}+`, label: "Technologies" },
                { value: `${experience.length}`, label: "Roles" },
                { value: "3", label: "Projects" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-4xl text-primary">{stat.value}</dd>
                  <dt className="mt-1 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div role="tablist" aria-label="About me" className="flex gap-8 border-b border-border">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "-mb-px border-b-2 pb-4 text-sm font-semibold tracking-[0.18em] uppercase transition-colors",
                    tab === item.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`panel-${tab}`}
              aria-labelledby={`tab-${tab}`}
              key={tab}
              className="animate-in pt-8 duration-500 fade-in slide-in-from-bottom-2"
            >
              {tab === "skills" && (
                <ul className="grid gap-4 sm:grid-cols-2">
                  {skills.map((skill) => (
                    <li key={skill.name} className="rounded-lg border border-border bg-card p-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-sm text-primary tabular-nums">{skill.level}%</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={skill.name}
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="mt-4 h-1 overflow-hidden rounded-full bg-secondary"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-primary"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {tab === "experience" && (
                <ol className="relative ml-2 space-y-10 border-l border-border pl-8">
                  {experience.map((job) => (
                    <li key={`${job.role}-${job.duration}`} className="relative">
                      <span className="absolute top-1.5 -left-[2.3rem] size-2.5 rounded-full bg-primary ring-4 ring-background" />
                      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                        {job.duration}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-foreground">{job.role}</h3>
                      <p className="mt-1 text-sm font-medium text-foreground/80">{job.company}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {job.description}
                      </p>
                    </li>
                  ))}
                </ol>
              )}

              {tab === "education" && (
                <ul className="space-y-4">
                  {education.map((item) => (
                    <li
                      key={item.institution}
                      className="grid gap-4 rounded-lg border border-border bg-card p-6 sm:grid-cols-[minmax(0,1fr)_auto]"
                    >
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl text-foreground">{item.degree}</h3>
                        <p className="mt-1 text-sm font-medium text-foreground/80">
                          {item.institution}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Department: {item.department}
                        </p>
                      </div>
                      <div className="sm:text-right">
                        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                          Graduated {item.year}
                        </p>
                        <p className="mt-2 text-sm text-foreground">{item.performance}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
