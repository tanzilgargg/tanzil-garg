"use client";

import { useEffect, useState } from "react";

export function useTime(tz: string) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return t;
}

export function Clock({ city, tz, compact }: { city: string; tz: string; compact?: boolean }) {
  const t = useTime(tz);
  if (compact) {
    return (
      <span className="mono nav__clock" suppressHydrationWarning>
        {city.slice(0, 3)} <time>{t}</time>
      </span>
    );
  }
  return (
    <div className="clock">
      <span>{city}</span>
      <time suppressHydrationWarning>{t}</time>
    </div>
  );
}
