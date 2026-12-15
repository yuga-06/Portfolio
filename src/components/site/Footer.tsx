import { profile } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="font-display text-xl tracking-[0.35em] text-foreground">
          {profile.brand}
          <span className="text-primary">.</span>
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Designed and built with care.
        </p>
      </div>
    </footer>
  );
}
