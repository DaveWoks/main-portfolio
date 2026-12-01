export type Theme = "dark" | "light"

export const themeStorageKey = "portfolio-theme"

// Runs before the page paints so a saved light theme never flashes dark first.
export const themeInitScript = `
  try {
    if (localStorage.getItem("${themeStorageKey}") === "light") {
      document.documentElement.dataset.theme = "light"
    }
  } catch (error) {}
`
