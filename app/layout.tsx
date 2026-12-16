import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";

/**
 * Inter is self-hosted rather than pulled from next/font/google: it removes a
 * third-party request from every page load, keeps the site working on networks
 * where fonts.googleapis.com is unreachable, and is one less domain in a
 * privacy review. The two files are the variable Inter from @fontsource — the
 * `opsz` build, so optical sizing works at display sizes.
 */
const inter = localFont({
  src: [
    { path: "./fonts/inter-variable.woff2", weight: "100 900", style: "normal" },
    {
      path: "./fonts/inter-variable-ext.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const SITE_URL = "https://trawos.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Trawos — attendance that proves itself",
    template: "%s · Trawos",
  },
  description:
    "Trawos (Track Work Status) is an employee attendance platform with photo-verified, geofenced check-in from your team's own phones, face verification, live field-team location and travel reimbursement, and one admin console for shifts, leave, overtime and payroll-ready exports.",
  keywords: [
    "attendance system",
    "employee check-in app",
    "geofenced attendance",
    "biometric attendance alternative",
    "field workforce tracking",
    "shift management software",
    "leave management",
    "HR attendance India",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Trawos",
    title: "Trawos — attendance that proves itself",
    description:
      "Photo-verified, geofenced check-in from your team's own phones. Live field-team location. One admin console for shifts, leave, overtime and exports.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trawos — attendance that proves itself",
    description:
      "Photo-verified, geofenced check-in from your team's own phones, with one admin console behind it.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fbf9f7",
  colorScheme: "light",
};

/**
 * Reveal targets start hidden so there is no flash of un-animated content
 * before GSAP takes over. `reveal-armed` is rendered into the server HTML
 * rather than added by a script, because anything that mutates <html> before
 * React hydrates produces a hydration mismatch on className.
 *
 * That leaves two cases to cover without touching the markup React rendered:
 *
 *   • JS present but the motion bundle never runs (chunk error, slow network,
 *     blocked script) — this failsafe drops the class after 2.6s. It fires long
 *     after hydration, so React has already stopped diffing. It cannot un-hide
 *     anything GSAP has legitimately staged: GSAP writes inline opacity on its
 *     targets, which outranks the stylesheet rule.
 *   • JS disabled entirely — the <noscript> override below un-hides everything.
 *
 * Reduced motion needs no script at all: the media query in globals.css already
 * forces these elements visible.
 *
 * The same script starts listening for real reader input immediately, well
 * before React hydrates. MotionProvider reads `__trawosReaderMoved` so that a
 * reader who starts scrolling on a deep-linked page is never yanked to the
 * anchor afterwards — by the time a React effect could attach those listeners,
 * the first flick of a trackpad has already happened.
 */
const REVEAL_FAILSAFE = `(function(){try{window.setTimeout(function(){
document.documentElement.classList.remove('reveal-armed')},2600);
window.__trawosReaderMoved=false;
var f=function(){window.__trawosReaderMoved=true};
['wheel','touchstart','keydown','pointerdown'].forEach(function(e){
window.addEventListener(e,f,{passive:true,once:true})});
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} reveal-armed`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_FAILSAFE }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-dark"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <ScrollToTop />
        <SiteHeader />
        <MotionProvider>
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
