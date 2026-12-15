export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme";

/** Used until the visitor picks a theme with the toggle. */
export const DEFAULT_THEME: Theme = "light";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/**
 * Runs before paint (inlined in <head> via <InlineScript>) so the correct
 * palette is applied to <html> before the first render — no flash of the
 * wrong theme. Anything other than a stored "dark" (including an old
 * "system" choice) falls back to the default.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=s==="light"||s==="dark"?s:${JSON.stringify(DEFAULT_THEME)};var e=document.documentElement;e.dataset.theme=t;e.style.colorScheme=t;}catch(_){}})();`;
