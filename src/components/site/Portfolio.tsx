import { ArrowUpRight } from "lucide-react";

import portalImage from "@/assets/project-portal.jpg";
import shopImage from "@/assets/project-shop.jpg";
import tasksImage from "@/assets/project-tasks.jpg";
import { projects } from "@/content/portfolio";

import { SectionHeading } from "./SectionHeading";

const images = { shop: shopImage, tasks: tasksImage, portal: portalImage };

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work."
          lead="A few projects that show how I think about structure, detail and the people using the product."
        />
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.key}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-lg border border-border bg-card shadow-elegant transition-colors hover:border-primary/60"
              >
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src={images[project.key]}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    width={1472}
                    height={1104}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <h3 className="font-display text-2xl text-foreground">{project.title}</h3>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs text-foreground/80"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
