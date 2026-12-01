"use client";
import Link from "next/link";
import { useT } from "@/components/Providers";
import { Topo } from "@/components/Topo";

export default function NotFound() {
  const { t } = useT();
  return (
    <main>
      <header className="wrap hero nf">
        <Topo />
        <h1 className="name">404</h1>
        <h2><span>&lt;</span> {t.nfTitle} <span>/&gt;</span></h2>
        <p className="lead">{t.nfText}</p>
        <div className="cta">
          <Link className="btn fill" href="/">{t.nfHome}</Link>
          <Link className="btn" href="/portfolio/">Portfolio</Link>
        </div>
      </header>
    </main>
  );
}
