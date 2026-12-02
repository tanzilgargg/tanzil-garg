"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="not-found wrap">
      <p className="mono muted">(Something broke)</p>
      <h1 className="not-found__code">
        Oops<span>.</span>
      </h1>
      <p className="h-m" style={{ maxWidth: "30ch" }}>
        An experiment got out of hand. Try again, or head back home.
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <button type="button" className="btn btn--solid" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="btn">
          Home
        </Link>
      </div>
    </section>
  );
}
