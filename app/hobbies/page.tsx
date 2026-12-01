"use client";
import { useState } from "react";
import { useT } from "@/components/Providers";
import { Ico } from "@/components/Icon";
import { TripMap } from "@/components/TripMap";
import { Lightbox } from "@/components/Lightbox";
import { HOBBIES, MOSAIC, type Photo } from "@/lib/content";

export default function HobbiesPage() {
  const { t, tr } = useT();
  const [box, setBox] = useState<{ list: Photo[]; i: number } | null>(null);
  return (
    <main>
      <header className="wrap phead">
        <h1 className="ptitle">{t.offTitle}</h1>
        <p className="lead">{t.offLead}</p>
      </header>
      <section className="trip">
        <div className="wrap">
          <div className="mosaic">
            {MOSAIC.map((p, i) => (
              <button className="ph has" key={p.src} onClick={() => setBox({ list: MOSAIC, i })} aria-label={tr(p.c)}>
                <img src={p.src} alt={tr(p.c)} loading="lazy" /><span className="cap">{tr(p.c)}</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 64 }}>
            <h2><span>&lt;</span> {t.tripH} <span>/&gt;</span></h2>
            <p className="note">{t.tripP}</p>
            <div className="stats">
              <div><Ico name="calendar" /><span><b>26</b> {t.days}</span></div>
              <div><Ico name="road" /><span><b>~1,700</b> {t.kmMoto}</span></div>
              <div><Ico name="motorbike" /><span><b>10</b> {t.daysMoto}</span></div>
              <div><Ico name="map-pin" /><span><b>4</b> {t.regions}</span></div>
            </div>
            <TripMap onOpen={(list, i) => setBox({ list, i })} />
          </div>
        </div>
      </section>
      <section className="hob band">
        <div className="wrap">
          <h2><span>&lt;</span> {t.hobH} <span>/&gt;</span></h2>
          <div className="hobs">
            {HOBBIES.map((h) => (
              <div key={h.i}><Ico name={h.i} /><div><h3>{tr(h.t)}</h3><p>{tr(h.d)}</p></div></div>
            ))}
          </div>
        </div>
      </section>
      {box && <Lightbox list={box.list} start={box.i} onClose={() => setBox(null)} />}
    </main>
  );
}
