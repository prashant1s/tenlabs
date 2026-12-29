"use client";

import { useEffect } from "react";

export function BackendBookmark({ bookmarks }: { bookmarks: Record<string, string> }) {
  useEffect(() => {
    // The original question number lives in the URL fragment, available only in the browser.
    function followBookmark() {
      const destination = bookmarks[window.location.hash];
      if (destination) window.location.replace(destination);
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, [bookmarks]);
  return null;
}
