import { Code2, Database, Layers, Server } from "lucide-react";

import { services } from "@/content/portfolio";

import { SectionHeading } from "./SectionHeading";

const icons = [Code2, Layers, Server, Database];

export function Services() {
  return (
    <section id="services" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="What I can help with."
          lead="From a single screen to a complete product, I focus on work that is clear, dependable and pleasant to use."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <li
                key={service.title}
                className="group bg-surface p-8 transition-colors hover:bg-card"
              >
                <Icon className="size-7 text-primary" strokeWidth={1.4} />
                <p className="mt-8 text-xs tracking-[0.2em] text-muted-foreground">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl text-foreground">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
