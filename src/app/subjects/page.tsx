import { pageMeta, subjectGroups, interviewHeading } from "@/lib/library";
import { SubjectCard } from "@/components/Library";

export const metadata = pageMeta(
  "CSE Interview Questions for Campus Placements",
  "Study operating systems, databases, networking, OOP, algorithms and software engineering with worked answers, code and comparison tables.",
  "/subjects",
);

export default function Subjects() {
  return (
    <section className="wrap interior">
      <h1>{interviewHeading}</h1>
      <p className="lead">Choose a guide to search questions, read explanations, and review code examples.</p>
      {subjectGroups.map(group => (
        <section key={group.id} id={group.id}>
          <h2 className="moreGuides">{group.title}</h2>
          <div className="grid">
            {group.guides.map(subject => <SubjectCard key={subject.slug} subject={subject}/>)}
          </div>
        </section>
      ))}
    </section>
  );
}
