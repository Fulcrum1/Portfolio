"use client";
import { useT } from "@/components/Providers";
import { Html } from "@/components/Html";
import { Ico, Tech } from "@/components/Icon";
import { EDUCATION, EMAIL, EXPERIENCE, TECH_GROUPS, type Entry } from "@/lib/content";

function Timeline({ list }: { list: Entry[] }) {
  const { tr, lang } = useT();
  return (
    <div className="tl">
      {list.map((e) => (
        <div className="ev" key={e.t.en + e.w.en}>
          <div><div className="when">{tr(e.w)}</div><div className="where">{tr(e.p)}</div></div>
          <div>
            <h3>{tr(e.t)}</h3>
            <div className="kind">{tr(e.k)}</div>
            <p className="sum">{tr(e.s)}</p>
            {e.h && e.l && (<><h4>{tr(e.h)}</h4><ul>{e.l[lang].map((x) => <Html as="li" key={x} html={x} />)}</ul></>)}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PortfolioPage() {
  const { t } = useT();
  const titles = { front: "Front-end", back: "Back-end", data: t.pfData, tools: t.pfTools };
  return (
    <main className="pf-page">
      <header className="wrap phead">
        {/* Shown only when printing: turns the page into a one-document resume header */}
        <div className="print-only print-head">
          <strong>Guillaume Trapet</strong> · {t.role} · {EMAIL} · guillaumetrapet.com
        </div>
        <h1 className="ptitle">Portfolio</h1>
        <p className="lead">{t.pfLead}</p>
        <button className="btn no-print" onClick={() => window.print()} style={{ marginTop: 24 }}><Ico name="dl" />{t.print}</button>
      </header>
      <section className="pf"><div className="wrap"><h2><span>&lt;</span> {t.pfExp} <span>/&gt;</span></h2><Timeline list={EXPERIENCE} /></div></section>
      <section className="pf band"><div className="wrap"><h2><span>&lt;</span> {t.pfEdu} <span>/&gt;</span></h2><Timeline list={EDUCATION} /></div></section>
      <section className="pf">
        <div className="wrap">
          <h2><span>&lt;</span> TECH STACK <span>/&gt;</span></h2>
          <div className="techgrid">
            {TECH_GROUPS.map((g) => (
              <div key={g.k}><h3>{titles[g.k]}</h3><div className="stack">{g.items.map((s) => <Tech key={s} name={s} />)}</div></div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
