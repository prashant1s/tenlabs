import type { Metadata } from "next";
import subjects from "../../core/bank.json";

export { subjects };
export const coreSubjects = subjects.slice(0, 7);
export const backendSubjects = subjects.filter(subject =>
  subject.questions.some(question => "backendNumber" in question)
);
export const subjectGroups = [
  { id: "core", title: "Core CSE subjects", guides: coreSubjects },
  {
    id: "programming",
    title: "Programming and system design",
    guides: subjects.filter(subject =>
      !coreSubjects.includes(subject) && !backendSubjects.includes(subject)
    ),
  },
  { id: "backend", title: "Backend development", guides: backendSubjects },
];
export const interviewHeading = "Top Interview experiences";
export const companies = [
  {
    slug: "capgemini-2027",
    title: "Capgemini Exceller 2027",
    caption: "Exceller 2027",
    description: "Preview the Round 1 English questions or open Google Drive for technical MCQs, debugging exercises and AI-assisted coding practice.",
    driveUrl: "https://drive.google.com/drive/folders/1st5rf24OrQPG3UPpcZxK9YydLjNrqfSr?usp=drive_link",
    path: ["data-structures", "sql", "software-engineering"],
    exercise: "A program counts every test submission as a separate student. Explain how you would find the bug, count each student only once and test the fix with repeated submissions.",
  },
  { slug: "tcs", title: "TCS", description: "Practise array reasoning, then connect your solutions to memory and SQL fundamentals.", path: ["data-structures", "operating-systems", "database-systems"], exercise: "Find the second-largest distinct score in a list. Trace your solution on repeated and negative scores, then explain its time and space costs." },
  { slug: "wipro", title: "Wipro", description: "Build a clear explanation of an object model, its data, and how you would test it.", path: ["object-oriented-programming", "database-systems", "software-engineering"], exercise: "Design a student enrolment class. Sketch the tables behind it and describe a test that prevents the same student enrolling twice." },
  { slug: "infosys", title: "Infosys", description: "Work through coding fundamentals and practise explaining design choices aloud.", path: ["data-structures", "object-oriented-programming", "software-engineering"], exercise: "Implement a list reversal, explain the loop invariant, and walk through tests for zero, one, and two elements." },
  { slug: "accenture", title: "Accenture", description: "Follow a web request from the browser to a database and through a delivery team.", path: ["computer-networks", "database-systems", "software-engineering"], exercise: "Trace a placement registration from a browser to a database. Explain how you would verify that a submission was stored successfully." },
];
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tenlabs.online");
if (!["https:", "http:"].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTP or HTTPS URL without credentials.");
}

export const baseUrl = new URL(siteUrl.origin);
export const siteName = "TenLabs Prep";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const canonical = new URL(path, baseUrl);
  const image = {
    url: new URL("/study-desk.webp", baseUrl),
    alt: "Computer and study guides on a TenLabs Prep study desk",
    width: 1536,
    height: 1024,
  };
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_IN",
      url: canonical,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
