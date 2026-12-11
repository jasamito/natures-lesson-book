// Apply the saved or device theme before the page paints (prevents a flash).
// Loaded without defer in <head> on purpose. Kept as a file (not inline) so the
// Content-Security-Policy can forbid inline scripts.
(function () {
  var t = null;
  try { t = localStorage.getItem("theme"); } catch (e) {}
  var dark = t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();
