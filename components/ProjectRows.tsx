"use client";
import { useState } from "react";
import { useT } from "./Providers";
import { Html } from "./Html";
import { Brand, Ico, Tags } from "./Icon";
import type { Project } from "@/lib/content";

function Row({ p, pro }: { p: Project; pro?: boolean }) {
  const { t, tr, lang } = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="row">
      <div><h3>{tr(p.t)}</h3><div className="meta">{tr(p.m)}</div></div>
      <div className="desc">
        <Html as="p" html={tr(p.d)} />
        {p.more && (
          <>
            <button className="more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t.less : t.more}</button>
            {open && <ul className="mlist">{p.more[lang].map((x) => <li key={x}>{x}</li>)}</ul>}
          </>
        )}
      </div>
      <div className="side">
        {pro && !p.s.length && (
          <a className="std" href="#stackbase">
            <span className="sicons">{["laravel", "vue", "inertia", "mysql", "php"].map((k) => <Brand key={k} name={k} />)}</span>
            <span className="stxt">{t.std}<Ico name="arrow-up" /></span>
          </a>
        )}
        {p.s.length > 0 && <Tags list={p.s} />}
        {p.x && <div className="diff">{tr(p.x)}</div>}
        {p.url && <a className="gh" href={p.url} target="_blank" rel="noopener"><Ico name="github" />{t.code}</a>}
      </div>
    </div>
  );
}

export function ProjectRows({ list, pro }: { list: Project[]; pro?: boolean }) {
  return <div className="rows">{list.map((p) => <Row key={p.t.en} p={p} pro={pro} />)}</div>;
}
