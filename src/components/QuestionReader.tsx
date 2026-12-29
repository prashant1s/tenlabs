"use client";

import { useState } from "react";
import { Search, Link2 } from "lucide-react";

type Block = { type: string; text: string };
type Question = {
  question: string;
  answer: Block[];
  level: string;
  page: number;
  backendNumber?: number;
};

function Answer({ blocks }: { blocks: Block[] }) {
  const content = [];
  for (let i = 0; i < blocks.length; i++) {
    const { type, text } = blocks[i];
    if (type === "row") {
      const rows = [text.split(" | ")];
      while (blocks[i + 1]?.type === "row") rows.push(blocks[++i].text.split(" | "));
      const hasHeader = rows.length > 1 && rows.every(row => row.length === rows[0].length);
      content.push(
        <div className="comparison" key={i}>
          <table><tbody>{rows.map((row, index) => {
            const Cell = hasHeader && index === 0 ? "th" : "td";
            return <tr key={index}>{row.map((value, column) => <Cell key={column}>{value}</Cell>)}</tr>;
          })}</tbody></table>
        </div>
      );
    } else if (type === "code") {
      content.push(<pre key={i}><code>{text}</code></pre>);
    } else if (type === "tags") {
      content.push(<p className="keywords" key={i}>{text.split(" | ").join(" · ")}</p>);
    } else {
      content.push(<p key={i}>{text}</p>);
    }
  }
  return content;
}

export function QuestionReader({ questions }: { questions: Question[] }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const results = questions.map((item, index) => ({ ...item, number: index + 1 }))
    .filter(item => item.question.toLowerCase().includes(query) ||
      item.answer.some(block => block.text.toLowerCase().includes(query)));

  return (
    <>
      <div className="studyTools">
        <label><Search size={18}/><input type="search" value={search}
          aria-label="Search questions and answers" placeholder="Search questions and answers"
          onChange={event => setSearch(event.target.value)}/></label>
        <span aria-live="polite">{results.length} of {questions.length}</span>
      </div>
      {!results.length && <p>No matches. <button onClick={() => setSearch("")}>Clear search</button></p>}
      {!!results.length && <details className="contents">
        <summary>Jump to a question</summary>
        <div>{results.map(item =>
          <a key={item.number} href={`#q${item.number}`}>{item.number}. {item.question}</a>
        )}</div>
      </details>}
      {results.map(item => (
        <section key={item.number} id={`q${item.number}`} className="question">
          <div className="questionMeta">
            {item.level && <strong>{item.level}</strong>}
            <span>{item.backendNumber ? "Backend guide" : "Guide"} p. {item.page}</span>
            <a href={`#q${item.number}`} aria-label={`Link to question ${item.number}`}><Link2 size={18}/></a>
          </div>
          <h2>{item.number}. {item.question}</h2>
          <Answer blocks={item.answer}/>
        </section>
      ))}
    </>
  );
}
