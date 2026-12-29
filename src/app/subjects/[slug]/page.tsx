import Link from "next/link";
import { notFound } from "next/navigation";
import { subjects, pageMeta, interviewHeading } from "@/lib/library";
import { QuestionReader } from "@/components/QuestionReader";
import { BreadcrumbData } from "@/components/StructuredData";
import "../reader.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return subjects.map(({ slug }) => ({ slug }));
}

async function readSubject({ params }: Props) {
  const { slug } = await params;
  return subjects.find(subject => subject.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const subject = await readSubject(props);
  const count = subject.questions.length;
  const answered = subject.questions.filter(question => question.answer.length > 0).length;
  const coverage = answered === count
    ? "with answers"
    : answered ? `with ${answered} worked answers` : "for self-study";
  return pageMeta(
    `${count} ${subject.title} Interview Questions`,
    `Practise ${count} ${subject.title} interview questions ${coverage} for campus placements. ${subject.description}`,
    "/subjects/" + subject.slug,
  );
}

export default async function Study(props: Props) {
  const subject = await readSubject(props);
  return (
    <div className="studyPage">
      <BreadcrumbData section="subjects" name={subject.title} slug={subject.slug}/>
      <div className="studyLayout">
        <aside className="subjectNav">
          <Link href="/subjects">All subjects</Link>
          {subjects.map(item => (
            <Link href={`/subjects/${item.slug}`} key={item.slug}
              aria-current={item.slug === subject.slug ? "page" : undefined}>
              {item.title}<small>{item.questions.length}</small>
            </Link>
          ))}
        </aside>
        <article className="studyArticle">
          <Link className="textLink" href="/subjects">Subject library</Link>
          <h1>{interviewHeading} in {subject.title}</h1>
          <p>{subject.description}</p>
          <QuestionReader key={subject.slug} questions={subject.questions}/>
        </article>
      </div>
    </div>
  );
}
