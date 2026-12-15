import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";

import { SectionHeading } from "./SectionHeading";

type Field = keyof ContactInput;

export function Contact() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({ mutationFn: (data: ContactInput) => send({ data }) });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form).entries()));
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as Field;
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const fallback = `Please email ${profile.email} instead.`;
    mutation.mutate(result.data, {
      onSuccess: (outcome) => {
        if (outcome.ok) {
          form.reset();
          toast.success("Message sent", { description: "Thank you — I'll get back to you soon." });
        } else if (outcome.reason === "not_configured") {
          toast.info("Sending isn't switched on yet", { description: fallback });
        } else {
          toast.error("Your message couldn't be sent", { description: fallback });
        }
      },
      onError: () => toast.error("Your message couldn't be sent", { description: fallback }),
    });
  };

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: Field) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  return (
    <section id="contact" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something together."
            lead="I'm open to internships, full-time roles and interesting collaborations. Send a note and I'll get back to you."
          />
          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex items-center gap-4">
              <Mail className="size-5 shrink-0 text-primary" strokeWidth={1.4} />
              <a href={`mailto:${profile.email}`} className="text-foreground hover:text-primary">
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <MapPin className="size-5 shrink-0 text-primary" strokeWidth={1.4} />
              <span className="text-foreground">{profile.location}</span>
            </li>
          </ul>
          <ul className="mt-8 flex flex-wrap gap-6">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.2em] text-foreground/80 uppercase hover:text-primary"
                >
                  {link.label}
                  <ArrowUpRight className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-lg border border-border bg-card p-6 shadow-elegant sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" autoComplete="name" className="mt-2 h-11" {...describedBy("name")} />
              {fieldError("name")}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" className="mt-2 h-11" {...describedBy("email")} />
              {fieldError("email")}
            </div>
          </div>
          <div className="mt-6">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" name="subject" className="mt-2 h-11" {...describedBy("subject")} />
            {fieldError("subject")}
          </div>
          <div className="mt-6">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={6} className="mt-2" {...describedBy("message")} />
            {fieldError("message")}
          </div>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="disabled:opacity-60 mt-8 inline-flex w-full items-center justify-center rounded-md bg-gradient-primary px-7 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {mutation.isPending ? "Sending…" : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
