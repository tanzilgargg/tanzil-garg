import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found wrap">
      <p className="mono muted">(Error 404)</p>
      <h1 className="not-found__code">
        Lost<span>.</span>
      </h1>
      <p className="h-m" style={{ maxWidth: "28ch" }}>
        This page wandered off. Let&apos;s get you somewhere <em className="accent">interesting</em>.
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn--solid">
          Home <ArrowUpRight aria-hidden="true" />
        </Link>
        <Link href="/work" className="btn">
          See the work <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
