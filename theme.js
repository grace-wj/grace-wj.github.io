// Site-wide color theming. Loaded in <head> on every page so the saved theme is
// applied to <html> before first paint (no flash). The rotating control only
// exists on the home page; every page just reads the persisted choice.
//
// Themes are palettes of CSS variables defined in style.css under
// [data-theme="<id>"]. This file only knows each theme's id + display name and
// the cycle order. "mono" is the default black-and-white and carries no
// data-theme attribute (style.css :root already holds those values).
(function () {
  const THEMES = [
    { id: 'mono',          name: 'prefer color?' },               // default b&w — resting label
    { id: 'phantom',       name: 'phantom',       dark: true },   // dark — midnight indigo + spectral blue/violet glow
    { id: 'shadow',        name: 'shadow',        dark: true },   // dark — pure black + slate teal + crimson
    { id: 'chaos-theory',  name: 'chaos theory',  dark: true },   // dark — plum + neon pink + rainbow nav pills + flipped mark
    { id: 'night-runner',  name: 'night runner',  dark: true },   // dark — asphalt + electric yellow + royal violet
    { id: 'rainbow-trail', name: 'rainbow trail' },               // light — crisp paper + drifting 9-stop pastel prism
    { id: 'paper',         name: 'paper' },                       // light — warm cotton manuscript + ruled lines + red-pen marks
    { id: 'desert-oasis',  name: 'desert oasis' },                // light — warm sand + golden ochre + azure + green nav
    { id: 'milkshake',     name: 'milkshake' },                   // light — white + ink navy + cyan + 5-color pastel nav
  ];
  const STORAGE_KEY = 'site-theme';

  function indexOfId(id) {
    const i = THEMES.findIndex((t) => t.id === id);
    return i === -1 ? 0 : i;
  }

  function read() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function write(id) {
    try { localStorage.setItem(STORAGE_KEY, id); } catch (e) { /* ignore */ }
  }

  // Apply a theme to <html>. mono => no attributes (falls back to :root).
  function apply(theme) {
    const root = document.documentElement;
    if (theme && theme.id !== 'mono') root.setAttribute('data-theme', theme.id);
    else root.removeAttribute('data-theme');
    if (theme && theme.dark) root.setAttribute('data-theme-scheme', 'dark');
    else root.removeAttribute('data-theme-scheme');
  }

  // Label for the home-page control: the default shows the invitation; any
  // active color theme shows its name with a "click for next" arrow.
  function labelFor(i) {
    return i === 0 ? THEMES[0].name : THEMES[i].name + ' \u2192';
  }

  // Run immediately (in <head>, pre-paint): resolve + apply the saved theme.
  // Optional ?theme=<id> query param previews a theme directly.
  const param = new URLSearchParams(window.location.search).get('theme');
  let current = indexOfId(param || read());
  apply(THEMES[current]);

  // Wire the rotating control once the DOM is ready (home page only).
  function wire() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.textContent = labelFor(current);
    btn.setAttribute('aria-label', 'change color theme');
    btn.addEventListener('click', () => {
      current = (current + 1) % THEMES.length;
      apply(THEMES[current]);
      write(THEMES[current].id);
      btn.textContent = labelFor(current);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
