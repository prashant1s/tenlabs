"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Layers } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./SiteChrome.module.css";

export function PrimaryNav({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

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
    <nav aria-label="Primary" className={styles.primary}>
      <Link className={styles.home} href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
      <details className={styles.subjects} ref={menu} onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) {
          event.currentTarget.open = false;
        }
      }}>
        <summary aria-current={pathname.startsWith("/subjects") ? "location" : undefined}>
          All subjects <ChevronDown size={15} aria-hidden="true"/>
        </summary>
        <div className={styles.panel}>{children}</div>
      </details>
      <Link href="/companies" aria-current={pathname.startsWith("/companies") ? "location" : undefined}>
        Company prep
      </Link>
      <Link href="/#professor-notes">Professor Notes</Link>
      <Link className={styles.practice} href="/#practice"><Layers size={17} aria-hidden="true"/>Quick practice</Link>
    </nav>
  );
}
