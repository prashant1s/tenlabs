import Image from "next/image";
import Link from "next/link";
import { BookOpen, GraduationCap, Layers, Plus } from "lucide-react";
import { Practice } from "@/components/Practice";
import { ProfessorNotes } from "@/components/ProfessorNotes";
import { SubjectBrowser } from "@/components/SubjectBrowser";
import { WebsiteData } from "@/components/StructuredData";
import samples from "../../core/subjects.json";
import { companies, interviewHeading, pageMeta, subjectGroups, subjects } from "@/lib/library";
import styles from "./page.module.css";

export const metadata = pageMeta(
  "Campus Placement Prep for TCS, Wipro & Infosys | TenLabs Prep",
  "Practise core CSE interview questions and explore placement preparation materials for Capgemini Exceller 2027, TCS, Wipro, Infosys and Accenture.",
  "/",
);

const faqs = [
  ["Where should I start?", "For a coding round, start with arrays in Data Structures. For a technical interview, pick a topic from your résumé and practise explaining it with a project example."],
  ["How do I prepare for a specific company?", "Choose a company above to see a suggested order for three subjects and a mock interview prompt. Each path is an independent TenLabs study plan. Check your recruitment invitation for the assessment format."],
  ["Where can I find the lecture slides?", "Under Professor Notes, select a folder to preview its contents. Choose Open in Google Drive to read the slides and PDFs in a new tab."],
  ["Do I need an account?", "You can browse the guides, practise questions and open the company study paths for free without signing up."],
];

const groups = subjectGroups.map(group => ({
  id: group.id,
  guides: group.guides.map(({ slug, title, questions, description }) => ({
    slug, title, description, count: questions.length,
  })),
}));

const questionCount = subjects.reduce((sum, subject) => sum + subject.questions.length, 0);

export default function Home() {
  return (
    <div className={styles.home}>
      <WebsiteData/>
      <section className={`wrap ${styles.hero}`}>
        <div>
          <div className={styles.kicker}><GraduationCap size={21}/>Campus placement preparation</div>
          <h1>Placement prep,<br/><em>made simple.</em></h1>
          <p>
            Practise {questionCount.toLocaleString("en-IN")} interview questions across {subjects.length} subjects,
            study your professors’ notes, and prepare for your target company.
          </p>
          <div className={styles.actions}>
            <a className="button" href="#subjects"><BookOpen size={19}/>Explore subjects</a>
            <a className="secondary" href="#practice"><Layers size={18}/>Quick practice</a>
          </div>
        </div>
        <Image className={styles.art} src="/campus-desk.webp" width={1536} height={1024}
          sizes="(max-width: 760px) 90vw, (max-width: 1350px) 46vw, 618px"
          alt="Illustration of a vintage computer, textbooks and a college campus at sunrise"
          loading="eager" fetchPriority="high"/>
      </section>

      <section className={styles.companyBand} aria-labelledby="company-heading">
        <div className={`wrap ${styles.companies}`}>
          <h2 id="company-heading"><Link href="/companies">Company study paths</Link></h2>
          <div>
            {companies.map(company => (
              <Link key={company.slug} href={`/companies/${company.slug}`} prefetch={false}
                className={company.caption ? styles.featuredCompany : undefined}
                aria-label={`${company.title} placement preparation`}>
                <Image src={`/companies/${company.slug}.png`} alt={company.title}
                  width={150} height={60} sizes="(max-width: 560px) 22vw, 150px" className={styles[company.slug]}/>
                {company.caption && <span>{company.caption}</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.library}`} id="subjects">
        <div className={styles.heading}>
          <h2>{interviewHeading}</h2>
          <Link href="/subjects" className="textLink">View all {subjects.length} subjects</Link>
        </div>
        <SubjectBrowser groups={groups}/>
      </section>

      <section id="practice" className={styles.practice}>
        <div className={`wrap ${styles.split}`}>
          <div>
            <div className={styles.kicker}>Quick practice</div>
            <h2>How would you<br/><em>answer this?</em></h2>
            <p>Try explaining the concept aloud. Reveal the answer to check your reasoning, then move to the next question.</p>
          </div>
          <Practice samples={samples.map(({ title, questions }) => ({ title, questions }))}/>
        </div>
      </section>

      <ProfessorNotes/>

      <section className={`wrap ${styles.project}`}>
        <Image src="/study-desk.webp" width={1536} height={1024} sizes="(max-width:760px) 90vw, 40vw"
          alt="Computer, textbooks and a pencil on graph paper"/>
        <div>
          <div className={styles.kicker}>Project walkthrough</div>
          <h2>Explain a project in your interview</h2>
          <p>Imagine you built a campus placement portal. What happens when a student applies for a job?</p>
          <ol>
            <li><Link href="/subjects/database-systems">Model the application</Link>
              <p>Use a unique student and job ID pair to prevent duplicate applications.</p>
            </li>
            <li><Link href="/subjects/computer-networks">Trace the request</Link>
              <p>Follow the Apply click from the browser to the server and back.</p>
            </li>
            <li><Link href="/subjects/software-engineering">Test the outcome</Link>
              <p>Submit twice. Check for one database record and a clear status for the student.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className={`wrap ${styles.faq}`} id="faq">
        <h2>Common questions</h2>
        <div>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus size={20}/></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
