"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export function SubjectMenu({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = menu.current;
    if (!element) return;

    function closeOutside(event: Event) {
      if (element?.open && event.target instanceof Node && !element.contains(event.target)) {
        element.open = false;
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (element?.open && event.key === "Escape") {
        element.open = false;
        element.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <details className="subjectMenu" ref={menu} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) {
        event.currentTarget.open = false;
      }
    }}>
      <summary>All subjects <ChevronDown size={16} aria-hidden="true"/></summary>
      <div className="subjectPanel">{children}</div>
    </details>
  );
}
