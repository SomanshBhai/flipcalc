"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyButton({ text, label = "Copy", className = "btn small secondary" }) {
  const [done, setDone] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setDone(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 1800);
  }

  return (
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {done ? "Copied ✓" : label}
    </button>
  );
}
