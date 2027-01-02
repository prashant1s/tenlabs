"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, FolderOpen, Maximize2, Pause, Play, X } from "lucide-react";
import styles from "./ProfessorNotes.module.css";

const folders = [
  {
    title: "Computer Networks",
    image: "/professor-notes/computer-networks.png",
    topics: "Data communication and routing principles",
    url: "https://drive.google.com/drive/folders/1lpjjJv_sfD1Dwhk2vfVOttj2fBKTnuDD?usp=drive_link",
  },
  {
    title: "Image Processing",
    image: "/professor-notes/image-processing.png",
    topics: "Pixel relationships, enhancement, segmentation and compression",
    url: "https://drive.google.com/drive/folders/1jyMucpx_M9oA9wY5VZtoYgRhFDPWHa7t?usp=drive_link",
  },
  {
    title: "Generative AI",
    image: "/professor-notes/generative-ai.png",
    topics: "Autoencoders, GANs, transformers and diffusion models",
    url: "https://drive.google.com/drive/folders/1F7epuzjig5Ul293qOyKzXVSa2Bd3cseh?usp=drive_link",
  },
  {
    title: "LLMs and GenAI",
    image: "/professor-notes/llm-genai.png",
    topics: "BERT, GPT, prompt engineering and language model evaluation",
    url: "https://drive.google.com/drive/folders/1PNtYhCMhBoLmCAwAae87ATyAt2Kn_zko?usp=drive_link",
  },
];

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribeToMotionChanges(onChange: () => void) {
  const preference = window.matchMedia(reducedMotion);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

export function ProfessorNotes() {
  const [index, setIndex] = useState(0);
  const autoplay = useSyncExternalStore(
    subscribeToMotionChanges,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const [playbackChoice, setPlaying] = useState<boolean>();
  const playing = playbackChoice ?? autoplay;
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLElement>(null);
  const folder = folders[index];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const bounds = gallery.current?.getBoundingClientRect();
      if (bounds && bounds.top < window.innerHeight && bounds.bottom > 0 && !document.hidden) {
        setIndex(current => (current + 1) % folders.length);
      }
    }, 7000);
    return () => window.clearInterval(timer);
  }, [playing]);

  function select(next: number) {
    setPlaying(false);
    setIndex((next + folders.length) % folders.length);
  }

  const driveLink = (
    <a className="button" href={folder.url} target="_blank" rel="noopener noreferrer"
      onPointerEnter={() => setPlaying(false)}
      aria-label={`Open ${folder.title} in Google Drive (new tab)`}>
      <FolderOpen size={18}/> Open in Google Drive
    </a>
  );

  return (
    <section className={`wrap ${styles.gallery}`} id="professor-notes" ref={gallery}
      aria-labelledby="notes-title" aria-roledescription="carousel"
      onFocus={event => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}>
      <h2 id="notes-title">Professor Notes</h2>
      <p>Preview the lecture slides and PDFs, then open the subject folder in Google Drive.</p>
      <div className={styles.panel}>
        <div className={styles.thumbnails}>
          {folders.map((item, position) => (
            <button key={item.url} type="button" aria-pressed={index === position}
              onClick={() => select(position)}>
              <Image src={item.image} width={108} height={66} sizes="108px" alt=""/>
              {item.title}
            </button>
          ))}
        </div>
        <div className={styles.viewer}>
          <div className={styles.frame}>
            <button type="button" className={styles.preview} aria-label={`Enlarge ${folder.title} preview`}
              onClick={() => {
                setPlaying(false);
                dialog.current?.showModal();
              }}>
              <Image src={folder.image} fill sizes="(max-width: 850px) 90vw, 760px"
                alt={`${folder.title} folder showing ${folder.topics}`}/>
              <Maximize2 size={19}/>
            </button>
            <button type="button" className={styles.previous} aria-label="Previous folder" onClick={() => select(index - 1)}>
              <ChevronLeft/>
            </button>
            <button type="button" className={styles.next} aria-label="Next folder" onClick={() => select(index + 1)}>
              <ChevronRight/>
            </button>
            <button type="button" className={styles.play} aria-label={playing ? "Pause previews" : "Play previews"}
              onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={16} fill="currentColor"/> : <Play size={16} fill="currentColor"/>}
            </button>
          </div>
          <div className={styles.caption}>
            <div aria-live={playing ? "off" : "polite"}>
              <h3>{folder.title}</h3>
              <p>{folder.topics}</p>
            </div>
            {driveLink}
          </div>
        </div>
      </div>
      <dialog className={styles.dialog} ref={dialog} aria-label={folder.title}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className={styles.toolbar}>
          {driveLink}
          <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X/></button>
        </div>
        <div className={styles.enlarged}>
          <Image src={folder.image} width={1525} height={940} unoptimized alt={`${folder.title} lecture files`}/>
        </div>
      </dialog>
    </section>
  );
}
