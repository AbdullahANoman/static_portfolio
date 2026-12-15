/**
 * Renders an inline script that runs synchronously during HTML parsing (before
 * first paint) on hard navigations. React warns in development when a component
 * renders a raw <script>, so on the client we emit `type="text/plain"` (inert)
 * and let `suppressHydrationWarning` absorb the type mismatch.
 *
 * See node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
