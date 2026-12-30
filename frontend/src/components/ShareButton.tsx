import { Check, Share2 } from "lucide-react";
import { useState } from "react";

/** Opens the device's share menu, or copies the link where there isn't one. */
export function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
      // Rejects when the visitor closes the menu, which needs no message.
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus("Copy the link from the address bar");
    }
    setTimeout(() => setStatus(""), 3000);
  }

  return (
    <button type="button" className="share" onClick={share}>
      {status === "Link copied" ? <Check aria-hidden /> : <Share2 aria-hidden />}
      <span role="status">{status || "Share"}</span>
    </button>
  );
}
