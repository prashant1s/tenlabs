"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Binary, BookOpen, Boxes, Braces, CodeXml, Cpu, Database, FileCode2, Globe,
  Layers, Network, PanelsTopLeft, Search, Server, Shuffle, Table2, Workflow,
} from "lucide-react";
import styles from "./SubjectBrowser.module.css";

type Guide = { title: string; slug: string; description: string; count: number };
type Group = { id: string; guides: Guide[] };

const groupNames: Record<string, string> = {
  core: "Core CSE",
  programming: "Programming",
  backend: "Backend",
};

const topics: Record<string, [typeof Cpu, string]> = {
  "operating-systems": [Cpu, "OS scheduling threads"],
  "database-systems": [Database, "DBMS"],
  "computer-networks": [Network, "CN TCP IP"],
  "object-oriented-programming": [Boxes, "OOP OOPs"],
  "data-structures": [Braces, "DSA arrays algorithms"],
  "software-engineering": [Workflow, "SE SDLC Agile Scrum"],
  sql: [Table2, "database"],
  cpp: [CodeXml, "cpp OOP"],
  "system-design": [Server, "HLD"],
  "low-level-design": [Layers, "LLD"],
  javascript: [FileCode2, "JS"],
  typescript: [Binary, "TS"],
  nextjs: [PanelsTopLeft, "NextJS"],
  react: [Boxes, "ReactJS"],
  nodejs: [Server, "NodeJS"],
  expressjs: [Workflow, "ExpressJS"],
  "rest-apis": [Globe, "HTTP"],
  mongodb: [Database, "NoSQL"],
  mongoose: [Table2, "MongoDB"],
};

export function SubjectBrowser({ groups }: { groups: Group[] }) {
  const router = useRouter();
  const [activeId, setActiveId] = useState(groups[0].id);
  const active = groups.find(group => group.id === activeId) ?? groups[0];
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const results = query
    ? groups.flatMap(group => group.guides).filter(guide => {
        const aliases = topics[guide.slug]?.[1] ?? "";
        return [guide.title, guide.description, aliases].some(text => text.toLowerCase().includes(query));
      })
    : active.guides;

  return (
    <>
      <div className={styles.tools}>
        <div className={styles.filters} role="group" aria-label="Subject categories">
          {groups.map(group => (
            <button type="button" key={group.id} aria-pressed={!query && group.id === active.id}
              onClick={() => {
                setActiveId(group.id);
                setSearch("");
              }}>
              {groupNames[group.id]}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <Search size={18}/>
          <input type="search" aria-label="Search all subjects" placeholder="Search all subjects"
            value={search} onChange={event => setSearch(event.target.value)}/>
        </label>
      </div>
      <div className={styles.results} aria-live="polite">
        {results.map(guide => {
          const Icon = topics[guide.slug]?.[0] ?? BookOpen;
          return (
            <Link className={styles.guide} key={guide.slug} href={`/subjects/${guide.slug}`} prefetch={false}>
              <span className={styles.icon}><Icon size={26} strokeWidth={1.65}/></span>
              <div>
                <h3>{guide.title}</h3>
                <span>{guide.count} questions</span>
              </div>
            </Link>
          );
        })}
        {!query && (
          <button type="button" className={styles.random} onClick={() => {
            const guide = results[Math.floor(Math.random() * results.length)];
            const number = Math.floor(Math.random() * guide.count) + 1;
            router.push(`/subjects/${guide.slug}#q${number}`);
          }}>
            <Shuffle size={23}/> Random question
          </button>
        )}
        {!results.length && <p className={styles.empty}>No subjects found. <button type="button" onClick={() => setSearch("")}>Clear search</button></p>}
      </div>
    </>
  );
}
