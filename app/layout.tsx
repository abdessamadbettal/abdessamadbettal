import type { Metadata, Viewport } from "next";
import { Cascadia_Code } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { site } from "@/lib/site";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { SiteHeader } from "@/components/nav/site-header";
import { SiteFooter } from "@/components/nav/site-footer";
import { Cursor } from "@/components/ui/cursor";
import { JsonLd } from "@/components/seo/json-ld";

/* One typeface for the whole site. Cascadia Code is a coding face, so setting
   the display, body and labels in it makes the page read as something a
   developer wrote rather than something a template produced. Hierarchy comes
   from weight and scale — 700 for display, 300 for body — since a monospace
   gives up width as a variable. Loaded once, so it costs one file. */
const cascadia = Cascadia_Code({
  variable: "--font-cascadia",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.jobTitle}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  applicationName: `${site.name} — Portfolio`,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: `${site.name} — ${site.shortTitle}`,
    title: `${site.name} — ${site.jobTitle}`,
    description: site.description,
    locale: site.locale,
    firstName: "Abdessamad",
    lastName: "Bettal",
    username: "abdessamadbettal",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.jobTitle}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cascadia.variable} h-full`}
    >
      <body className="min-h-full">
        <JsonLd />
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-3 font-mono text-xs uppercase tracking-widest text-paper focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-100"
        >
          Skip to content
        </a>
        <Cursor />
        <SmoothScroll>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </SmoothScroll>
        <GoogleAnalytics gaId="G-0B3K5BFTM5" />
      </body>
    </html>
  );
}
