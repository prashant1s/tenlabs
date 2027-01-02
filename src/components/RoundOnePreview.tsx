"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText } from "lucide-react";
import pages from "../../core/capgemini-round1.json";
import styles from "./RoundOnePreview.module.css";

const folder = "/companies/capgemini-2027";
const pdf = `${folder}/Capgemini-Round1-Questions.pdf`;

export function RoundOnePreview() {
  const [index, setIndex] = useState(0);
  const [textView, setTextView] = useState(false);
  const page = pages[index];
  const number = index + 1;

  return (
    <section id="round-1" className={styles.preview} aria-labelledby="round-title">
      <div className={styles.heading}>
        <div>
          <h2 id="round-title">Round 1 questions</h2>
          <span>PDF · {pages.length} pages · 1.3 MB</span>
        </div>
        <div className={styles.links}>
          <a className="secondary" href={pdf} target="_blank" rel="noopener noreferrer">
            Open PDF <ExternalLink size={16} aria-hidden="true"/>
          </a>
          <a className="button" href={pdf} download>
            <Download size={17} aria-hidden="true"/>Download
          </a>
        </div>
      </div>
      <div className={styles.viewer}>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous page" disabled={index === 0}
            onClick={() => setIndex(index - 1)}><ChevronLeft size={20}/></button>
          <select aria-label="Jump to page" value={index} onChange={event => setIndex(Number(event.target.value))}>
            {pages.map(({ title }, i) => <option key={i} value={i}>{i + 1}. {title}</option>)}
          </select>
          <button type="button" aria-label="Next page" disabled={number === pages.length}
            onClick={() => setIndex(index + 1)}><ChevronRight size={20}/></button>
          <span aria-live="polite">Page {number} of {pages.length}</span>
          <button type="button" aria-pressed={textView} onClick={() => setTextView(!textView)}>
            <FileText size={17} aria-hidden="true"/>Text view
          </button>
        </div>
        {textView ? (
          <div className={styles.transcript}>
            <h3>{page.title}</h3>
            <small>Square brackets mark uncertain or missing wording in the source.</small>
            {page.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
        ) : (
          <Image className={styles.paper} src={`${folder}/${number}.webp`} key={number}
            width={1190} height={1684} sizes="(max-width: 680px) 85vw, 570px"
            alt={`Round 1, page ${number}. ${page.title}. Select Text view to read the transcript.`}/>
        )}
      </div>
    </section>
  );
}
