"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

export function EmailBox({ email }: { email: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [status, setStatus] = useState<"copied" | "selected" | "idle">("idle");
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      if (link.current) window.getSelection()?.selectAllChildren(link.current);
      setStatus("selected");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 3000);
  }

  return (
    <div className="emailbox">
      <a ref={link} href={`mailto:${email}`}>
        {email}
      </a>
      <button
        type="button"
        id="copy-email"
        aria-label="Copy email address"
        onClick={copyEmail}
      >
        <Icon name={status === "copied" ? "check" : "copy"} />
      </button>
      <small id="copy-status" role="status">
        {status === "copied"
          ? "Email copied"
          : status === "selected"
            ? "Email selected. Copy it to continue."
            : ""}
      </small>
    </div>
  );
}
