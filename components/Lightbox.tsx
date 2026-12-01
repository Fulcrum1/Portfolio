"use client";
import { useEffect, useRef, useState } from "react";
import { useT } from "./Providers";
import type { Photo } from "@/lib/content";

/** Full-screen photo viewer: arrows or swipe-free buttons to move, Esc or click outside to close. */
export function Lightbox({ list, start, onClose }: { list: Photo[]; start: number; onClose: () => void }) {
  const { t, tr } = useT();
  const [i, setI] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = (d: number) => setI((v) => (v + d + list.length) % list.length);
  useEffect(() => {
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const p = list[i];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={tr(p.c)} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <figure>
        <img src={p.src} alt={tr(p.c)} />
        <figcaption>{tr(p.c)} <span>{i + 1} / {list.length}</span></figcaption>
      </figure>
      {list.length > 1 && (<>
        <button className="lb-prev" onClick={() => go(-1)} aria-label={t.prevPhoto}>‹</button>
        <button className="lb-next" onClick={() => go(1)} aria-label={t.nextPhoto}>›</button>
      </>)}
      <button ref={closeRef} className="lb-close" onClick={onClose} aria-label={t.close}>×</button>
    </div>
  );
}
