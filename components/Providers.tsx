"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { UI_TEXT, type Lang, type L } from "@/lib/content";

type Theme = "light" | "dark";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; theme: Theme; setTheme: (t: Theme) => void };
const PrefCtx = createContext<Ctx | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "fr") setLangState("fr");
      if (localStorage.getItem("theme") === "dark") setThemeState("dark");
    } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem("lang", l); } catch {} };
  const setTheme = (t: Theme) => { setThemeState(t); try { localStorage.setItem("theme", t); } catch {} };
  return <PrefCtx.Provider value={{ lang, setLang, theme, setTheme }}>{children}</PrefCtx.Provider>;
}

export function usePrefs() {
  const c = useContext(PrefCtx);
  if (!c) throw new Error("usePrefs must be used inside <Providers>");
  return c;
}

/** Text helpers: t = UI strings for the current language, tr() picks a translated value. */
export function useT() {
  const { lang } = usePrefs();
  return { t: UI_TEXT[lang], lang, tr: (v: L) => v[lang] };
}
