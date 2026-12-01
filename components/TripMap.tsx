"use client";
import { useState } from "react";
import { useT } from "./Providers";
import { Ico } from "./Icon";
import MAPS from "@/lib/maps.json";
import { CITY, HOK, HOPS, REGIONS, type Photo } from "@/lib/content";

type MapData = { W: number; H: number; d: string; B: { x0: number; x1: number; y0: number; y1: number } };
const merc = (la: number) => Math.log(Math.tan(Math.PI / 4 + (la * Math.PI) / 360));
/** Web-Mercator projection of [lat, lon] into the SVG coordinates of a map. */
function proj(M: MapData) {
  const sx = M.W / (M.B.x1 - M.B.x0);
  return ([la, lo]: [number, number]): [number, number] => [
    +((lo - M.B.x0) * sx).toFixed(1),
    +(((merc(M.B.y1) - merc(la)) * 180) / Math.PI * sx).toFixed(1),
  ];
}
const LEFT_LABELS = ["Shiretoko", "Kawayu", "Akan", "Otaru"];
const gmaps = HOK.map((s) => `${s.lat},${s.lon}`).join("/");

export function TripMap({ onOpen }: { onOpen: (list: Photo[], i: number) => void }) {
  const { t, tr } = useT();
  const [view, setView] = useState<"jp" | "hok">("jp");
  const [stop, setStop] = useState("otaru");
  const M = (MAPS as Record<string, MapData>)[view === "jp" ? "jp" : "hok"];
  const P = proj(M);
  const loop = "M" + HOK.map((s) => P([s.lat, s.lon]).join(" ")).join("L");
  const sel = HOK.find((s) => s.id === stop)!;

  return (
    <>
      <div className="days" role="tablist">
        <button role="tab" aria-selected={view === "jp"} className={view === "jp" ? "on" : ""} onClick={() => setView("jp")}>{t.vJapan}</button>
        <button role="tab" aria-selected={view === "hok"} className={view === "hok" ? "on" : ""} onClick={() => setView("hok")}>{t.vHok}</button>
      </div>
      <div className="tripview">
        <div>
          <div className="mapbox">
            <svg className="tmap" viewBox={`0 0 ${M.W} ${M.H}`} role="img" aria-label={view === "jp" ? t.vJapan : t.vHok}>
              <rect className="sea" width={M.W} height={M.H} />
              <path className="land" d={M.d} />
              {view === "jp" ? (
                <>
                  {HOPS.map(([a, b]) => {
                    const A = P(CITY[a]), B = P(CITY[b]);
                    const mx = (A[0] + B[0]) / 2 + (B[1] - A[1]) * 0.12, my = (A[1] + B[1]) / 2 - (B[0] - A[0]) * 0.12;
                    return <path key={a + b} className="hop" d={`M${A[0]} ${A[1]}Q${mx.toFixed(1)} ${my.toFixed(1)} ${B[0]} ${B[1]}`} />;
                  })}
                  <path className="rt" d={loop} />
                  {(() => { const a = P([45.6, 139.3]), b = P([41.4, 146]);
                    return <rect className="hokhit" x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} onClick={() => setView("hok")}><title>{t.seeLoop}</title></rect>; })()}
                  {(() => { const [x, y] = P([44.3, 142.3]); return <text className="rg" x={x} y={y} textAnchor="middle">Hokkaidō</text>; })()}
                  {([["Fukuoka", CITY.Fukuoka, "l"], ["Nagasaki", CITY.Nagasaki, "l"], ["Takachiho", CITY.Takachiho, "r"], ["Kyōto", CITY.Kyoto, "r"], ["Tōkyō", CITY.Tokyo, "r"]] as const).map(([n, c, k]) => {
                    const [x, y] = P(c as [number, number]);
                    return <g className="nt" key={n}><circle cx={x} cy={y} r={6} /><text x={k === "l" ? x - 11 : x + 11} y={y + 5} textAnchor={k === "l" ? "end" : "start"}>{n}</text></g>;
                  })}
                </>
              ) : (
                <>
                  <path className="rt" d={loop} />
                  {HOK.map((s) => {
                    const [x, y] = P([s.lat, s.lon]);
                    const left = LEFT_LABELS.includes(s.n);
                    return (
                      <g className={`nt pick ${s.id === stop ? "sel" : ""}`} key={s.id} onClick={() => setStop(s.id)} tabIndex={0} role="button" aria-label={s.n}
                        onKeyDown={(e) => { if (e.key === "Enter") setStop(s.id); }}>
                        <circle cx={x} cy={y} r={s.id === stop ? 11 : 7} />
                        <text x={left ? x - 14 : x + 14} y={y + 6} textAnchor={left ? "end" : "start"}>{s.n}</text>
                      </g>
                    );
                  })}
                </>
              )}
            </svg>
            <div className="legend">
              <span><i className="lm" />{t.legMoto}</span>
              {view === "jp" && <span><i className="lh" />{t.legOther}</span>}
            </div>
            {view === "hok" && (
              <a className="gm" href={`https://www.google.com/maps/dir/${gmaps}`} target="_blank" rel="noopener"><Ico name="map" />{t.gmAll}</a>
            )}
          </div>
          {view === "hok" && (
            <div className="stopphotos">
              <h4>{t.photosOf} · {sel.n} <span>{tr(sel.dates)}</span></h4>
              {sel.photos.length ? (
                <div className="sp">
                  {sel.photos.map((p, i) => (
                    <button key={p.src} className="ph has" onClick={() => onOpen(sel.photos, i)} aria-label={tr(p.c)}>
                      <img src={p.src} alt={tr(p.c)} loading="lazy" /><span className="cap">{tr(p.c)}</span>
                    </button>
                  ))}
                </div>
              ) : <p className="note">{t.noPhotos}</p>}
            </div>
          )}
        </div>
        <div className="daypanel">
          {view === "jp" ? (
            <ol className="regs">
              {REGIONS.map((r) => r.k === "hok" ? (
                <li key={r.k} className="go"><button onClick={() => setView("hok")}>
                  <div className="rh"><b>{r.n}</b><span>{tr(r.d)}</span></div><div className="rhow">{tr(r.how)}</div><div className="rx">{tr(r.x)}</div><span className="rmore">{t.seeLoop}</span>
                </button></li>
              ) : (
                <li key={r.k}><div className="rh"><b>{r.n}</b><span>{tr(r.d)}</span></div><div className="rhow">{tr(r.how)}</div><div className="rx">{tr(r.x)}</div></li>
              ))}
            </ol>
          ) : (
            <>
              <div className="dhead"><span className="dn">{tr(REGIONS[0].d)} · {tr(REGIONS[0].how)}</span><h3>{t.loopH}</h3><div className="dm">~1,700 km</div></div>
              <p>{t.loopP}</p>
              <h4>{t.steps} <small>{t.pickStop}</small></h4>
              <ol className="steps">
                {HOK.map((s) => (
                  <li key={s.id} className={s.id === stop ? "sel" : ""}>
                    <button onClick={() => setStop(s.id)}><b>{s.n}</b><span>{tr(s.dates)}</span></button>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    </>
  );
}
