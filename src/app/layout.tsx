import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Brand } from "@/components/Library";
import { SubjectMenu } from "@/components/SubjectMenu";
import { baseUrl, siteName, subjectGroups } from "@/lib/library";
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
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <div className="wrap nav">
            <Brand/>
            <nav aria-label="Primary">
              <SubjectMenu>
                <Link className="libraryLink" href="/subjects">View all subjects</Link>
                <div className="subjectColumns">
                  {subjectGroups.map(group => (
                    <section key={group.id}>
                      <strong>{group.title}</strong>
                      {group.guides.map(guide => (
                        <Link key={guide.slug} href={`/subjects/${guide.slug}`} prefetch={false}>
                          {guide.title}
                        </Link>
                      ))}
                    </section>
                  ))}
                </div>
              </SubjectMenu>
              <Link href="/#professor-notes">Professor Notes</Link>
              <Link href="/companies">Company prep</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap foot">
            <Brand/>
            <div className="footLinks">
              <Link href="/subjects">All subjects</Link>
              <Link href="/#practice">Quick practice</Link>
              <Link href="/#professor-notes">Professor Notes</Link>
              <Link href="/companies">Company prep</Link>
            </div>
          </div>
        </footer>
        {process.env.VERCEL === "1" && <><Analytics/><SpeedInsights/></>}
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID}/>}
      </body>
    </html>
  );
}
