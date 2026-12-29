import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { baseUrl, siteName } from "@/lib/library";
import "./globals.css";

const dmSans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
});

const newsreader = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2", weight: "200 800" },
    { path: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: baseUrl,
  applicationName: siteName,
  title: { default: siteName, template: `%s | ${siteName}` },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader/>
        <main id="main">{children}</main>
        <SiteFooter/>
        {process.env.VERCEL === "1" && <><Analytics/><SpeedInsights/></>}
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID}/>}
      </body>
    </html>
  );
}
