"use client";
import { useT } from "./Providers";
import { Ico } from "./Icon";
import { CopyEmail } from "./CopyEmail";
import { CV_URL, EMAIL, GITHUB, LINKEDIN } from "@/lib/content";

export function ContactList() {
  const { t } = useT();
  return (
    <div className="cto">
      <div className="ct"><span className="cti"><Ico name="mail" /></span><div><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
        <div className="cta2"><CopyEmail /><a className="cbtn" href={`mailto:${EMAIL}`}>{t.write}</a></div></div>
      <div className="ct"><span className="cti"><Ico name="linkedin" /></span><div><small>LinkedIn</small><a href={LINKEDIN} target="_blank" rel="noopener">guillaume-trapet</a></div>
        <div className="cta2"><a className="cbtn" href={LINKEDIN} target="_blank" rel="noopener">{t.open}</a></div></div>
      <div className="ct"><span className="cti"><Ico name="github" /></span><div><small>GitHub</small><a href={GITHUB} target="_blank" rel="noopener">Fulcrum1</a></div>
        <div className="cta2"><a className="cbtn" href={GITHUB} target="_blank" rel="noopener">{t.open}</a></div></div>
      <div className="ct"><span className="cti"><Ico name="dl" /></span><div><small>{t.resume}</small><a href={CV_URL} target="_blank" rel="noopener">{t.resumePdf}</a></div>
        <div className="cta2"><a className="cbtn" href={CV_URL} target="_blank" rel="noopener">{t.download}</a></div></div>
    </div>
  );
}
