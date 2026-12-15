import { createFileRoute } from "@tanstack/react-router";

import heroImage from "@/assets/hero-workspace.jpg";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Portfolio } from "@/components/site/Portfolio";
import { Services } from "@/components/site/Services";

const title = "YUGA — Software Developer Portfolio";
const description =
  "Yuga is an aspiring full stack software developer building innovative, user-friendly and scalable applications. Explore her skills, experience and projects.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative isolate">
      {/* Fixed photo: stays in place while the page scrolls over it. */}
      <div className="fixed inset-0 -z-10" aria-hidden="true">
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="size-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-overlay/45" />
        <div className="absolute inset-0 bg-linear-to-r from-overlay/90 via-overlay/45 to-transparent" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <section className="py-28 text-center sm:py-36" aria-label="Approach">
          <blockquote className="mx-auto max-w-3xl px-6 font-display text-3xl leading-snug text-foreground italic sm:text-5xl">
            “Good software feels simple because someone cared about the details.”
          </blockquote>
        </section>
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
