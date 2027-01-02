import Link from "next/link";
import { notFound } from "next/navigation";
import { FolderOpen } from "lucide-react";
import { companies, subjects, pageMeta } from "@/lib/library";
import { BreadcrumbData } from "@/components/StructuredData";
import { RoundOnePreview } from "@/components/RoundOnePreview";
import { DebuggingAssessment } from "@/components/DebuggingAssessment";
type Props = {params: Promise<{slug:string}>};
export function generateStaticParams() { return companies.map(({slug})=>({slug})); }
async function readCompany({params}:Props) {
  const {slug} = await params;
  return companies.find(c=>c.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const c = await readCompany(props);
  return pageMeta(
    c.driveUrl ? `${c.title} Round 1 Questions PDF and Prep Materials` : `${c.title} Placement Preparation and Mock Interview`,
    c.driveUrl ? `${c.title} prep. ${c.description}` : `Prepare for ${c.title} campus placements with a guided study plan and mock interview prompt. ${c.description}`,
    "/companies/" + c.slug,
  );
}
export default async function Track(props:Props) {
  const c=await readCompany(props);
  return (
    <article className="wrap interior reader">
      <BreadcrumbData section="companies" name={c.title} slug={c.slug}/>
      <Link className="textLink" href="/companies">Company study paths</Link>
      <h1>{c.title} placement prep</h1>
      <p className="lead">{c.description}</p>
      {c.driveUrl && (
        <a className="button" href={c.driveUrl} target="_blank" rel="noopener noreferrer">
          <FolderOpen size={19} aria-hidden="true"/>Open in Google Drive
        </a>
      )}
      {c.slug === "capgemini-2027" && (
        <>
          <p><a className="textLink" href="#ai-debugging">Jump to the 10 AI debugging questions</a></p>
          <RoundOnePreview/>
          <DebuggingAssessment/>
        </>
      )}
      <h2>Suggested study order</h2>
      <ol className="path">
        {c.path.map(slug => {
          const subject = subjects.find(item => item.slug === slug)!;
          return (
            <li key={slug}>
              <Link href={`/subjects/${slug}`}>{subject.title}</Link>
              <p>{subject.description}</p>
            </li>
          );
        })}
      </ol>
      <div className="exercise"><h2>Mock interview prompt</h2><p>{c.exercise}</p></div>
      <p className="source">An independent TenLabs practice plan. Check your recruitment invitation for the assessment format.</p>
    </article>
  );
}
