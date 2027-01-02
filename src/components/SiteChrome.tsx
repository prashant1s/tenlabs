import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, CodeXml, Cpu, Server } from "lucide-react";
import { companies, subjectGroups, subjects } from "@/lib/library";
import { PrimaryNav } from "./PrimaryNav";
import styles from "./SiteChrome.module.css";

function Brand() {
  return (
    <Link className={styles.brand} href="/" aria-label="TenLabs Prep home">
      <Image src="/brand.svg" alt="" width={43} height={43} unoptimized/>
      <span>TenLabs <em>Prep</em></span>
    </Link>
  );
}

const groupIcons = { core: Cpu, programming: CodeXml, backend: Server };

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`wrap nav ${styles.bar}`}>
        <Brand/>
        <PrimaryNav>
          <div className={styles.columns}>
            {subjectGroups.map(group => {
              const Icon = groupIcons[group.id as keyof typeof groupIcons];
              return (
                <section key={group.id}>
                  <strong><Icon size={18} aria-hidden="true"/>{group.title}</strong>
                  {group.guides.map(guide => (
                    <Link key={guide.slug} href={`/subjects/${guide.slug}`} prefetch={false}>
                      {guide.title}
                    </Link>
                  ))}
                </section>
              );
            })}
          </div>
          <Link className={styles.library} href="/subjects">
            View all {subjects.length} subjects <ArrowRight size={17} aria-hidden="true"/>
          </Link>
        </PrimaryNav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="wrap foot">
        <div className={styles.directory}>
          <div className={styles.intro}>
            <Brand/>
            <p>Interview questions, lecture notes and study plans for campus placements.</p>
          </div>
          <nav aria-label="Study guides">
            <h2>Study guides</h2>
            <Link href="/subjects">All subjects</Link>
            <Link href="/subjects#core">Core CSE</Link>
            <Link href="/subjects#programming">Programming &amp; design</Link>
            <Link href="/subjects#backend">Backend development</Link>
          </nav>
          <nav aria-label="Company prep">
            <h2><Link href="/companies">Company prep</Link></h2>
            {companies.map(company => (
              <Link key={company.slug} href={`/companies/${company.slug}`} prefetch={false}>{company.title}</Link>
            ))}
          </nav>
          <nav aria-label="Resources">
            <h2>Resources</h2>
            <Link href="/#practice">Quick practice</Link>
            <Link href="/#professor-notes">Professor Notes</Link>
            <Link href="/companies/capgemini-2027#round-1">Capgemini Round 1 PDF</Link>
            <Link href="/#faq">Common questions</Link>
          </nav>
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} TenLabs Prep</span>
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true"/></a>
        </div>
      </div>
    </footer>
  );
}
