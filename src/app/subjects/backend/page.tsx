import { backendSubjects } from "@/lib/library";
import { SubjectCard } from "@/components/Library";
import { BackendBookmark } from "./BackendBookmark";

export const metadata = { title: "Backend development", robots: { index: false } };

export default function BackendIndex() {
  const bookmarks: Record<string, string> = {};
  for (const subject of backendSubjects) {
    subject.questions.forEach((question, index) => {
      if ("backendNumber" in question) {
        bookmarks[`#q${question.backendNumber}`] = `/subjects/${subject.slug}#q${index + 1}`;
      }
    });
  }

  return (
    <section className="wrap interior">
      <BackendBookmark bookmarks={bookmarks}/>
      <h1>Backend development</h1>
      <div className="grid">
        {backendSubjects.map(subject => <SubjectCard key={subject.slug} subject={subject}/>)}
      </div>
    </section>
  );
}
