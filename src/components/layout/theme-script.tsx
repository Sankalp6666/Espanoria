import { THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * Applies the visitor's saved light/dark choice before the page is painted,
 * so the page never flashes in the wrong colours.
 */
const script = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
