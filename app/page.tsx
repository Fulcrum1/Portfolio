"use client";
import Link from "next/link";
import { useT } from "@/components/Providers";
import { Topo } from "@/components/Topo";
import { Html } from "@/components/Html";
import { Tech } from "@/components/Icon";
import { ProjectRows } from "@/components/ProjectRows";
import { ContactList } from "@/components/ContactList";
import { PRO, PERSO, BASE_STACK } from "@/lib/content";

const STACK = ["Laravel", "Vue.js", "Svelte", "React", "Next.js", "MySQL", "PostgreSQL", "Go", "Spring Boot"];

export default function HomePage() {
  const { t } = useT();
  return (
    <main>
      <header className="wrap hero" id="home">
        <Topo />
        <h1 className="name">Guillaume TRAPET</h1>
        <div className="prompt"><span>&gt;</span> <span className="ink">{t.role}</span></div>
        <Html as="p" className="lead" html={t.lead} />
        <div className="cta">
          <Link className="btn fill" href="/#projects">{t.c1}</Link>
          <Link className="btn" href="/#contact">{t.c2}</Link>
        </div>
        <p className="avail">{t.avail}</p>
      </header>

      <section id="about" className="band">
        <div className="wrap">
          <h2><span>&lt;</span> ABOUT <span>/&gt;</span></h2>
          <div className="about">
            <div>
              <Html as="p" html={t.aboutP1} />
              <Html as="p" html={t.aboutP2} />
              <Html as="p" className="offnote" html={t.offnote} />
              <div className="stack">{STACK.map((s) => <Tech key={s} name={s} />)}</div>
            </div>
            <div>
              <dl className="facts">
                {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <Link className="btn" href="/portfolio/" style={{ marginTop: 28 }}>{t.full}</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="wrap">
          <h2><span>&lt;</span> {t.hPro} <span>/&gt;</span></h2>
          <p className="note">{t.notePro}</p>
          <div className="base" id="stackbase"><span>{t.base}</span><span className="tags">{BASE_STACK.map((s) => <Tech key={s} name={s} />)}</span></div>
          <ProjectRows list={PRO} pro />
          <h2><span>&lt;</span> {t.hPerso} <span>/&gt;</span></h2>
          <p className="note">{t.notePerso}</p>
          <ProjectRows list={PERSO} />
        </div>
      </section>

      <section id="contact" className="band">
        <div className="wrap">
          <h2><span>&lt;</span> CONTACT <span>/&gt;</span></h2>
          <div className="contact">
            <div>
              <div className="big">{t.ctBig}</div>
              <p>{t.ctP}</p>
            </div>
            <ContactList />
          </div>
        </div>
      </section>
    </main>
  );
}
