"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useT, usePrefs } from "./Providers";
import { Ico } from "./Icon";

const SECTIONS = ["home", "about", "projects", "contact"] as const;

export function Nav() {
  const { t } = useT();
  const path = usePathname();
  const onHome = path === "/";
  const [active, setActive] = useState<string>(onHome ? "home" : path.includes("portfolio") ? "portfolio" : "");
  const lock = useRef(0);

  useEffect(() => {
    if (!onHome) { setActive(path.includes("portfolio") ? "portfolio" : ""); return; }
    let raf = 0;
    const spy = () => {
      raf = 0;
      if (performance.now() < lock.current) return;
      const line = innerHeight * 0.35;
      let cur = "home";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(spy); };
    const onEnd = () => { lock.current = 0; spy(); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scrollend", onEnd);
    spy();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("scrollend", onEnd); };
  }, [onHome, path]);

  const item = (id: string, href: string, label: string) => (
    <Link
      key={id}
      href={href}
      className={active === id ? "on" : ""}
      onClick={() => { if (onHome && id !== "portfolio") { setActive(id); lock.current = performance.now() + 1200; } }}
    >
      {label}
    </Link>
  );

  return (
    <nav className="nav" aria-label="Main">
      {item("home", "/#home", t.nav.home)}
      {item("about", "/#about", t.nav.about)}
      {item("projects", "/#projects", t.nav.projects)}
      {item("contact", "/#contact", t.nav.contact)}
      {item("portfolio", "/portfolio/", t.nav.portfolio)}
    </nav>
  );
}

export function Corner() {
  const { t } = useT();
  const { lang, setLang, theme, setTheme } = usePrefs();
  return (
    <div className="corner">
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={theme === "light" ? t.themeDark : t.themeLight} title={theme === "light" ? t.themeDark : t.themeLight}>
        <Ico name={theme === "light" ? "moon" : "sun"} />
      </button>
      <button onClick={() => setLang(lang === "en" ? "fr" : "en")} aria-label={lang === "en" ? "Passer en français" : "Switch to English"}>
        {lang === "en" ? "FR" : "EN"}
      </button>
    </div>
  );
}
