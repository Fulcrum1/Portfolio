"use client";
import { useState } from "react";
import { EMAIL } from "@/lib/content";
import { useT } from "./Providers";

export function CopyEmail({ className = "cbtn" }: { className?: string }) {
  const { t } = useT();
  const [done, setDone] = useState(false);
  return (
    <button
      className={className}
      onClick={async () => {
        try { await navigator.clipboard.writeText(EMAIL); setDone(true); setTimeout(() => setDone(false), 1600); } catch {}
      }}
    >
      {done ? t.copied : t.copy}
    </button>
  );
}
