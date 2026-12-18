export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  localStorage.setItem('cf-theme', theme)
}
