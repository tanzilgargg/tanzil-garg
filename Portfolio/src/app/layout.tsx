import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/content/site";
import { isDev } from "@/lib/content";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RevealObserver } from "@/components/RevealObserver";
import { Loader } from "@/components/Loader";
import { PlaceholderBadge } from "@/components/PlaceholderBadge";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `TANZIL. — ${site.fullName}`,
    template: "%s — TANZIL.",
  },
  description: site.description,
  authors: [{ name: site.fullName }],
  openGraph: {
    type: "website",
    siteName: "TANZIL.",
    title: `TANZIL. — ${site.fullName}`,
    description: site.tagline,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: "TANZIL.", description: site.tagline },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

// Runs before paint: marks JS as available (enables reveal animations)
// and skips the intro loader for repeat visits within a session.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('tz-seen'))d.classList.add('seen')}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Loader />
        <SmoothScroll />
        <RevealObserver />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {isDev && <PlaceholderBadge />}
      </body>
    </html>
  );
}
