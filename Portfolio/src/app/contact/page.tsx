import type { Metadata } from "next";
import { site } from "@/content/site";
import { Split } from "@/components/Split";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.fullName} — opportunities, collaborations and curious ideas.`,
};

export default function ContactPage() {
  return (
    <>
      <header className="page-head wrap">
        <p className="mono muted" style={{ marginBottom: "1.5rem" }}>
          (Contact)
        </p>
        <h1 className="cta__title" style={{ maxWidth: "14ch" }}>
          <Split text="Let's make something *curious.*" />
        </h1>
      </header>
      <section className="wrap" style={{ paddingBottom: "clamp(5rem, 10vw, 9rem)" }}>
        <div className="contact-grid grid">
          <div style={{ display: "grid", gap: "3rem", alignContent: "start" }}>
            <div style={{ display: "grid", gap: "0.75rem" }} data-reveal="">
              <span className="mono muted">Email</span>
              <a href={`mailto:${site.email}`} className="big-email u-link" style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.4rem)" }}>
                {site.email}
              </a>
              <CopyEmail email={site.email} className="muted" />
            </div>
            <div style={{ display: "grid", gap: "0.75rem" }} data-reveal="">
              <span className="mono muted">Elsewhere</span>
              <ul style={{ display: "grid", gap: "0.25rem" }}>
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="u-link h-m">
                      {s.label} ↗<span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: "grid", gap: "0.75rem" }} data-reveal="">
              <span className="mono muted">Based in</span>
              <p className="h-m">{site.location}</p>
            </div>
          </div>
          <div data-reveal="">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
