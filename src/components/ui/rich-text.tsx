import type { ReactNode } from "react";

/**
 * Renders the small writing conventions used in the content files:
 *   [LIKE THIS]   → highlighted placeholder (optionally "[LIKE THIS — a hint]")
 *   _¡Hola!_      → Spanish, in italics, announced in Spanish by screen readers
 *   **important** → bold
 *   ~नमस्ते~      → Hindi (Devanagari), announced in Hindi by screen readers
 * Spanish, Hindi and placeholders keep their own reading direction on
 * right-to-left (Urdu) pages.
 */
const INLINE_TOKENS =
  /(\[(?=[^\]]*[A-Z])[A-Z0-9][A-Z0-9 ,.&/+'’()–-]*(?: — [^\]\n]+)?\])|_([^_\n]+)_|\*\*([^*\n]+)\*\*|~([^~\n]+)~/g;

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_TOKENS)) {
    const [whole, placeholder, spanish, strong, hindi] = match;
    const start = match.index;
    if (start > cursor) nodes.push(text.slice(cursor, start));

    if (placeholder) {
      nodes.push(
        <mark key={start} lang="en" dir="ltr" className="placeholder-token">
          {placeholder}
        </mark>,
      );
    } else if (spanish) {
      nodes.push(
        <em key={start} lang="es" dir="ltr">
          {spanish}
        </em>,
      );
    } else if (strong) {
      nodes.push(
        <strong key={start} className="rich-strong">
          {strong}
        </strong>,
      );
    } else if (hindi) {
      nodes.push(
        <span key={start} lang="hi" dir="ltr">
          {hindi}
        </span>,
      );
    }
    cursor = start + whole.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export function RichText({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}
