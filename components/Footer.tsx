"use client";
import Link from "next/link";
import { useT } from "./Providers";
import { CV_URL, EMAIL, GITHUB, LINKEDIN } from "@/lib/content";

export function Footer() {
  const { t } = useT();
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Guillaume Trapet</span>
        <span className="fl">
          <a href={CV_URL} target="_blank" rel="noopener">{t.resumePdf}</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
          <Link href="/hobbies/">{t.nav.hobbies}</Link>
        </span>
      </div>
    </footer>
  );
}
