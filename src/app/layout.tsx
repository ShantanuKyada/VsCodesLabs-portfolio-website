import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { bootScript } from "@/lib/motion";
import { ViewTransition } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpotlightTracker } from "@/components/motion/spotlight-tracker";
import { PointerEffects } from "@/components/motion/pointer-effects";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below adds data-theme / data-motion to <html> before React hydrates.
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="scroll-progress" />
        <SiteHeader />
        {/* Cross-fades page content on navigation (styles: "Page transitions" in globals.css). */}
        <ViewTransition default="page">
          <main id="main" className="flex-1">
            {children}
          </main>
        </ViewTransition>
        <SiteFooter />
        <WhatsAppButton />
        <SpotlightTracker />
        <PointerEffects />
        <SmoothScroll />
        {/* Cookie-free Vercel Web Analytics. Only on Vercel: elsewhere its script doesn't exist (404). */}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
