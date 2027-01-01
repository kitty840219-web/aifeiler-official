export const THEME_KEY = "aifeiler.theme.v2";

export type Theme = "dark" | "light";

export function getStoredTheme(): Theme {
  try {
    return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function renderTheme(theme: Theme) {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

export function applyTheme(theme: Theme) {
  renderTheme(theme);
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // localStorage unavailable, skip persisting.
  }
}

// The new key deliberately starts the updated site in night mode once.
// New explicit choices persist; the old key remains untouched.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_KEY
)});if(t==="light")document.documentElement.setAttribute("data-theme","light");else document.documentElement.removeAttribute("data-theme");}catch(e){document.documentElement.removeAttribute("data-theme");}})();`;
