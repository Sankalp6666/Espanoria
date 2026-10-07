import type { JsonLdNode } from "@/lib/structured-data";

/**
 * Outputs schema.org structured data. "<" is escaped so the payload can never
 * close the script tag early (protects against script injection).
 */
export function JsonLd({ data }: { data: readonly JsonLdNode[] }) {
  const graph = { "@context": "https://schema.org", "@graph": data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
