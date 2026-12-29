import Link from "next/link";
import { BookOpen, Cpu, Database, Network, Layers, Braces, Workflow } from "lucide-react";
import { subjects, companies } from "@/lib/library";
const icons = [Cpu, Database, Network, Layers, Braces, Workflow];
export function Brand() {
  return <Link className="brand" href="/" aria-label="TenLabs Prep home"><span className="mark"><BookOpen size={23}/></span>TenLabs<span className="brandPrep">Prep</span></Link>;
}
export function SubjectCard({subject}: {subject: typeof subjects[number]}) {
  const index = subjects.findIndex(item => item.slug === subject.slug);
  const Icon = icons[index] ?? BookOpen;
  return <Link className={`subject card tone-${index % 3}`} href={`/subjects/${subject.slug}`}><div className="cardTop"><span className="tile"><Icon size={28} strokeWidth={1.5}/></span><span className="count">{subject.questions.length} questions</span></div><h3>{subject.title}</h3><p>{subject.description}</p></Link>;
}
export function CompanyList() {
  return <div className="companyList">{companies.map(c => <Link key={c.slug} href={`/companies/${c.slug}`}><h3>{c.title}</h3><p>{c.description}</p><span className="textLink">Open study path</span></Link>)}</div>;
}
