// All site imagery is optimised to WebP and bundled via Vite.
const mods = import.meta.glob("../assets/img/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function img(name: string): string {
  return mods[`../assets/img/${name}.webp`] ?? "";
}
