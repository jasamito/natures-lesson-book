// Nature's Lesson Book: small progressive enhancements. The site works without JavaScript.

// ---------- Theme toggle (the theme is applied before first paint by the inline script in base.njk) ----------
(() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-theme-toggle]");
  const label = () => {
    const dark = root.dataset.theme === "dark";
    buttons.forEach((b) => b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"));
  };
  const set = (theme, remember) => {
    root.dataset.theme = theme;
    if (remember) {
      try { localStorage.setItem("theme", theme); } catch { /* storage unavailable: still works for this page */ }
    }
    label();
  };
  buttons.forEach((b) => b.addEventListener("click", () => set(root.dataset.theme === "dark" ? "light" : "dark", true)));
  // Follow device changes until the reader picks a theme.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch { /* ignore */ }
    if (!saved) set(e.matches ? "dark" : "light", false);
  });
  label();
})();

// ---------- Mobile menu drawer ----------
(() => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const drawer = document.getElementById("nav-drawer");
  if (!toggle || !drawer) return;
  const setOpen = (open) => {
    drawer.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(drawer.hidden));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) { setOpen(false); toggle.focus(); }
  });
})();

// ---------- Topics dropdown (desktop) ----------
document.querySelectorAll("[data-dropdown]").forEach((btn) => {
  const menu = document.getElementById(btn.getAttribute("aria-controls") || "");
  const wrap = btn.parentElement;
  if (!menu || !wrap) return;
  const setOpen = (open) => { menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => setOpen(menu.hidden));
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) setOpen(false); });
  wrap.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setOpen(false); btn.focus(); } });
  wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget)) setOpen(false); });
});

// ---------- Carousels ----------
document.querySelectorAll("[data-carousel]").forEach((root) => {
  const track = root.querySelector(".carousel-track");
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  if (!track || !prev || !next) return;
  const step = () => (track.querySelector(".carousel-item")?.offsetWidth ?? 300) + 24;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = (dir) => track.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  const update = () => {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
});

// ---------- Search (Pagefind, loaded only when someone searches) ----------
let pagefindLoaded = null;
function loadPagefind() {
  if (pagefindLoaded) return pagefindLoaded;
  pagefindLoaded = new Promise((resolve) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/pagefind/pagefind-ui.css";
    document.head.append(css);
    const s = document.createElement("script");
    s.src = "/pagefind/pagefind-ui.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.append(s);
  });
  return pagefindLoaded;
}

/** Mounts the search UI once into `selector`. Shows `fallback` if the index isn't built. */
window.nlbMountSearch = async (selector, fallback, query) => {
  const ok = await loadPagefind();
  if (!ok || !window.PagefindUI) { fallback?.removeAttribute("hidden"); return; }
  const el = document.querySelector(selector);
  if (!el || el.childElementCount) return;
  const ui = new window.PagefindUI({ element: selector, showImages: false, showSubResults: true, resetStyles: false, autofocus: true });
  if (query) ui.triggerSearch(query);
};

(() => {
  const dialog = document.getElementById("search-dialog");
  if (!dialog) return;
  document.querySelectorAll("[data-search-open]").forEach((b) =>
    b.addEventListener("click", async () => {
      dialog.showModal();
      await window.nlbMountSearch("#search-ui", dialog.querySelector(".search-fallback"));
      dialog.querySelector("input")?.focus();
    }),
  );
  dialog.querySelector("[data-search-close]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  document.addEventListener("keydown", (e) => {
    const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
    if (e.key === "/" && !typing && !dialog.open) {
      e.preventDefault();
      document.querySelector("[data-search-open]")?.click();
    }
  });
})();

// ---------- Search page ----------
(() => {
  const el = document.getElementById("search-page-ui");
  if (!el) return;
  const q = new URLSearchParams(location.search).get("q") || undefined;
  window.nlbMountSearch("#search-page-ui", document.querySelector(".search-page-fallback"), q);
})();

// ---------- Contact form spam check (hCaptcha, loaded only on pages that have the widget) ----------
(() => {
  const widget = document.querySelector(".h-captcha");
  const form = widget?.closest("form");
  if (!widget || !form) return;
  widget.dataset.theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const s = document.createElement("script");
  s.src = "https://js.hcaptcha.com/1/api.js?recaptchacompat=off";
  s.async = true;
  document.body.append(s);
  const error = form.querySelector("[data-captcha-error]");
  form.addEventListener("submit", (e) => {
    const answer = form.querySelector('textarea[name="h-captcha-response"]')?.value;
    if (answer) { if (error) error.hidden = true; return; }
    e.preventDefault();
    if (error) error.hidden = false;
  });
})();
