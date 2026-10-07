import { Fragment, type ReactNode } from "react";

/**
 * Fills the {name} gaps in a translated sentence with text or elements
 * (such as links), so each language can put them where its grammar needs them.
 */
export function fillTemplate(template: string, values: Readonly<Record<string, ReactNode>>): ReactNode[] {
  return template.split(/(\{[a-zA-Z]+\})/).map((part, index) => {
    const name = /^\{([a-zA-Z]+)\}$/.exec(part)?.[1];
    return <Fragment key={index}>{name !== undefined && name in values ? values[name] : part}</Fragment>;
  });
}
