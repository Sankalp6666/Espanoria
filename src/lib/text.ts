/**
 * Removes the formatting marks used in content files (_Spanish_, **bold** and ~Hindi~),
 * for places that need plain text such as metadata and structured data.
 */
export function plainText(text: string): string {
  return text
    .replace(/_([^_\n]+)_/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/~([^~\n]+)~/g, "$1");
}
