import { ArrowDown, ArrowRight } from "lucide-react";

import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center">
      <div className="mx-auto w-full max-w-6xl px-6 pt-28 pb-24">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-primary uppercase">
          <span className="h-px w-10 bg-primary" />
          Portfolio
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[1.02] font-medium text-foreground sm:text-7xl lg:text-8xl">
          Hello, I'm <span className="text-gradient-primary italic">Yuga</span>
        </h1>
        <p className="mt-6 text-sm font-semibold tracking-[0.18em] text-foreground/90 uppercase sm:text-base">
          {profile.roles}
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{profile.intro}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-primary px-7 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
          >
            View My Work
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-foreground/40 px-7 py-3.5 text-sm font-semibold tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Contact Me
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-foreground/60 transition-colors hover:text-primary sm:block"
      >
        <ArrowDown className="size-5 animate-bounce" />
      </a>
    </section>
  );
}
