/** Renders trusted, hand-written content strings that contain simple inline HTML (<b>, <a>). */
export function Html({ as: Tag = "span", html, className }: { as?: "span" | "p" | "div" | "li"; html: string; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
