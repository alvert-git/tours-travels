import type { LucideIcon } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

interface SearchFieldProps {
  id: string;
  icon: LucideIcon;
  /** What the field is for, read out before its value */
  label: string;
  value: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

/** A search bar segment that opens a small panel above it. */
export function SearchField({ id, icon: Icon, label, value, open, onOpenChange, children }: SearchFieldProps) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!root.current?.contains(event.target as Node)) onOpenChange(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  });

  return (
    <div
      className="search-field"
      ref={root}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        onOpenChange(false);
        trigger.current?.focus();
      }}
    >
      <button
        type="button"
        id={`${id}-trigger`}
        ref={trigger}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-label={`${label}: ${value}`}
        onClick={() => onOpenChange(!open)}
      >
        <Icon aria-hidden />
        <span>{value}</span>
      </button>
      {open && (
        <div className="panel" id={`${id}-panel`} role="group" aria-label={label}>
          {children}
        </div>
      )}
    </div>
  );
}
