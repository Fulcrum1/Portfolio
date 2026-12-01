import { BRAND, UI } from "@/lib/icons";
import { TECH_ICON } from "@/lib/content";

/** Line icon from Tabler Icons. */
export function Ico({ name, className = "ic st" }: { name: string; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: UI[name] ?? "" }} />;
}
/** Brand logo from Simple Icons. */
export function Brand({ name }: { name: string }) {
  const d = BRAND[name];
  if (!d) return null;
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}
/** Technology label with its logo when one exists. */
export function Tech({ name }: { name: string }) {
  return <span><Brand name={TECH_ICON[name] ?? ""} />{name}</span>;
}
export function Tags({ list }: { list: string[] }) {
  return <div className="tags">{list.map((s) => <Tech key={s} name={s} />)}</div>;
}
