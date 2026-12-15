/** Turns a stored image path into a usable src: full URLs pass through, bare
 *  paths are served from /public. */
export function resolveImageUrl(url: string | null | undefined) {
  if (!url) return null;
  if (/^https?:\/\//.test(url)) return url;
  return `/${url.replace(/^\//, "")}`;
}

// Turns a resume URL into one that downloads instead of opening in a browser
// tab. Supabase Storage public URLs honour a `download` query param by sending
// `Content-Disposition: attachment`.
export function resolveResumeUrl(url: string | null | undefined) {
  const resolved = resolveImageUrl(url);
  if (!resolved) return null;
  if (resolved.includes("/storage/v1/object/public/") && !/[?&]download/.test(resolved)) {
    return `${resolved}${resolved.includes("?") ? "&" : "?"}download`;
  }
  return resolved;
}
