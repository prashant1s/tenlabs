"use client";

import { useState } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import styles from "./Practice.module.css";

type Sample = { title: string; questions: { question: string; answer: string }[] };

export function Practice({ samples }: { samples: Sample[] }) {
  const [subject, setSubject] = useState(0);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const { questions } = samples[subject];
  const current = questions[index];
  const last = index === questions.length - 1;

  function showQuestion(nextSubject: number, nextIndex: number) {
    setSubject(nextSubject);
    setIndex(nextIndex);
    setRevealed(false);
  }

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <select value={subject} aria-label="Practice subject"
          onChange={event => showQuestion(Number(event.target.value), 0)}>
          {samples.map((sample, position) => (
            <option key={sample.title} value={position}>{sample.title}</option>
          ))}
        </select>
        <span>{index + 1} of {questions.length}</span>
      </div>
      <div aria-live="polite">
        <h3>{current.question}</h3>
        <p hidden={!revealed} id="sample-answer">{current.answer}</p>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-expanded={revealed} aria-controls="sample-answer"
          onClick={() => setRevealed(!revealed)}>
          {revealed ? <EyeOff size={17}/> : <Eye size={17}/>}
          {revealed ? "Hide answer" : "Show answer"}
        </button>
        <button type="button" onClick={() => showQuestion(subject, last ? 0 : index + 1)}>
          {last && <RotateCcw size={16}/>}
          {last ? "Start again" : "Next question"}
        </button>
      </div>
    </div>
  );
}
