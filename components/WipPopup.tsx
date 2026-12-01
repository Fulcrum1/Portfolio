"use client";
import { useEffect, useRef } from "react";
import { useT } from "./Providers";

const KEY = "wip-seen";

/** "Site under construction" notice, shown once per browser session. Remove it from app/layout.tsx when the site is finished. */
export function WipPopup() {
  const { t } = useT();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch {}
    ref.current?.showModal();
  }, []);

  const remember = () => { try { sessionStorage.setItem(KEY, "1"); } catch {} };
  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} className="wip" aria-labelledby="wip-title" aria-describedby="wip-text" onClose={remember}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="wip-in">
        <h2 id="wip-title"><span>&lt;</span> {t.wipTitle} <span>/&gt;</span></h2>
        <p id="wip-text">{t.wipText}</p>
        <button className="btn fill" onClick={close}>{t.wipOk}</button>
      </div>
    </dialog>
  );
}
