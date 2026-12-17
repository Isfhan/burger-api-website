import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { INSTALL_COMMAND } from "./data";

/** Install pill with a copy button. */
export function InstallCommand({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be blocked (http, iframes). The command stays selectable.
    }
  }

  return (
    <div className={`ba-install ${className}`}>
      <span className="ba-install__cmd">
        <span className="ba-install__prompt" aria-hidden>
          $
        </span>
        {INSTALL_COMMAND}
      </span>
      <button
        type="button"
        className="ba-install__copy"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy install command"}
      >
        {copied ? <Check size={15} className="text-brand-ok" aria-hidden /> : <Copy size={15} aria-hidden />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
