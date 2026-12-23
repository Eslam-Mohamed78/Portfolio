// Also serialized into an inline <script> in the root layout, so it must stay
// self-contained: no imports or outer variables.
export function applyStoredTheme() {
  try {
    const stored = window.localStorage.getItem("theme");
    const dark = stored
      ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch {
    // storage can be blocked; keep the default theme
  }
}
