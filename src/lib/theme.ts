export type Theme = "light" | "dark" | "system";

export const THEME_STORAGE_KEY = "kumamorun-theme";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark" || value === "system";
}

export function getTheme(): Theme {
  if (typeof document === "undefined") {
    return "system";
  }

  const theme = document.documentElement.dataset.theme;

  return isTheme(theme) ? theme : "system";
}

export function setTheme(theme: Theme): void {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;

  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  root.dataset.theme = theme;
  root.classList.toggle("dark", isDark);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable. Keep the theme for this page.
  }
}

export const themeScript = `
(() => {
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let theme = "system";

  try {
    const saved = localStorage.getItem("${THEME_STORAGE_KEY}");

    if (saved === "dark" || saved === "light" || saved === "system") {
      theme = saved;
    }
  } catch {}

  root.dataset.theme = theme;

  function applyTheme() {
    const current = root.dataset.theme;

    root.classList.toggle(
      "dark",
      current === "dark" ||
        (current === "system" && media.matches)
    );
  }

  applyTheme();

  media.addEventListener("change", applyTheme);
})();
`;
