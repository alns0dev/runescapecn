export const themes = [
  { value: "classic", label: "Classic", description: "2007 Fixed — warm stone-brown interface" },
  { value: "modern", label: "Modern", description: "Resizable — dark slate interface" },
  { value: "parchment", label: "Parchment", description: "Quest scroll — light parchment pages" },
] as const

export type ThemeName = (typeof themes)[number]["value"]

export function readTheme(): ThemeName {
  const current = document.documentElement.dataset.theme
  return themes.some((t) => t.value === current) ? (current as ThemeName) : "classic"
}

export function applyTheme(theme: ThemeName) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem("rs-theme", theme)
  } catch {
    // storage blocked (private mode) — theme still applies for this visit
  }
}
