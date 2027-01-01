// Homepage masthead: a hand-lettered "gray juan" wordmark that morphs between
// designs on click/tap via an SVG displacement ("warp") transition.
//
// Affordances that it's clickable — all warp-based, no extra chrome:
//   - hover / keyboard focus: a gentle, living shimmer (the warp at low amplitude)
//   - shortly after load: one subtle wobble, so touch users (who never hover)
//     still get the "this is alive" hint.
// Every effect respects prefers-reduced-motion.
//
// Adding a new design: give it the same viewBox as the others ("0 0 1719 1121")
// so it stays aligned, then add its path to WORDMARKS below. (Source art is
// hand-lettered at 2160x1620, cropped to the shared union box, traced to SVG.)
(function () {
  const WORDMARKS = [
    '/wordmarks/wordmark-1.svg?v=2',
    '/wordmarks/wordmark-2.svg?v=2',
    '/wordmarks/wordmark-3.svg?v=2',
    '/wordmarks/wordmark-4.svg?v=2',
    '/wordmarks/wordmark-5.svg?v=2',
    '/wordmarks/wordmark-6.svg?v=2',
    { light: '/wordmarks/wordmark-7.webp?v=3', dark: '/wordmarks/wordmark-7-dark.webp?v=3' },
    '/wordmarks/wordmark-8.webp?v=1',
  ];

  // Mobile-only fit correction (consumed ONLY by the max-width:820px rule in
  // style.css; desktop computes transform:none, so its layout is untouched).
  // Each design sits slightly differently inside the shared 0 0 1719 1121 viewBox,
  // leaving small top/left margins. These per-design constants scale + shift the
  // art tight into the top-left so it fills the width. They're static geometry,
  // so they're hardcoded (not measured at runtime) — correct on first paint, no
  // extra fetch, no race.
  //   s = viewBox.width / contentBBox.width    (scale to fill width)
  //   x = -contentBBox.x / viewBox.width  (%)  (pull the left gap off the edge)
  //   y = -contentBBox.y / viewBox.height (%)  (pull the top gap off the edge)
  // For a NEW design, run this in devtools with the SVG path reachable and record
  // the result here (order must match WORDMARKS):
  //   fetch(SRC).then(r=>r.text()).then(t=>{const s=new DOMParser()
  //     .parseFromString(t,'image/svg+xml').documentElement;
  //     s.style.cssText='position:absolute;left:-9999px;visibility:hidden';
  //     document.body.append(s);const v=s.viewBox.baseVal,b=s.getBBox();s.remove();
  //     console.log({s:+(v.width/b.width).toFixed(4),x:+(-b.x/v.width*100).toFixed(2),
  //     y:+(-b.y/v.height*100).toFixed(2)});});
  const FILLS = [
    { s: 1.0024, x: -0.13, y: -0.72 },
    { s: 1.0122, x: -0.73, y: -1.44 },
    { s: 1.0040, x: -0.25, y: -1.09 },
    { s: 1.0034, x: -0.11, y: -0.49 },
    { s: 1.0027, x: -0.03, y: -0.06 },
    { s: 1.0042, x: -0.20, y: -0.57 },
    { s: 1.0017, x: -0.06, y: -0.09 },
    { s: 1.0135, x: -0.67, y: -0.13 },
  ];

  const DURATION = 700;        // ms, full morph (out + in)
  const PEAK_SCALE = 90;       // max displacement at the midpoint

  const HOVER_SCALE = 11;      // resting displacement of the hover/focus shimmer
  const TEASE_SCALE = 16;      // peak of the one-time post-load wobble
  const TEASE_DURATION = 620;  // ms, that wobble
  const TEASE_DELAY = 900;     // ms after load before it fires

  const stage = document.getElementById('masthead');
  const img = document.getElementById('masthead-img');

  // the mark is painted as a CSS mask (so the theme's --wm-ink colors it); swap
  // the design by pointing --wm-src (and --wm-src-dark for dark themes) at its asset.
  function setSrc(entry) {
    const light = typeof entry === 'string' ? entry : entry.light;
    const dark = typeof entry === 'string' ? entry : entry.dark;
    img.style.setProperty('--wm-src', 'url("' + light + '")');
    img.style.setProperty('--wm-src-dark', 'url("' + dark + '")');
  }
  // the warp runs on the stage, not on img: CSS applies `filter` before `mask`,
  // so filtering the masked span would only displace its flat --wm-ink fill and
  // leave the (unwarped) mask shape crisp. Filtering the parent displaces the
  // already-masked letterform instead. (.masthead has overflow:visible for this.)
  // Toggle a class rather than overwriting style.filter so themes can layer their
  // own filters (e.g. drop-shadow glow) without being clobbered.
  function setWarp(on) { stage.classList.toggle('is-warping', on); }
  const disp = document.getElementById('wm-disp');
  const turb = document.getElementById('wm-turb');
  if (!stage || !img || !disp || !turb) return;

  // Set the mobile fit vars for design i (synchronous: correct on first paint).
  function applyFill(i) {
    const f = FILLS[i];
    if (!f) return;
    img.style.setProperty('--wm-fill-s', f.s);
    img.style.setProperty('--wm-fill-x', f.x + '%');
    img.style.setProperty('--wm-fill-y', f.y + '%');
  }

  const STORAGE_KEY = 'wm-index';

  function loadSavedIndex() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw === null) return null;
      const n = parseInt(raw, 10);
      return Number.isInteger(n) && n >= 0 && n < WORDMARKS.length ? n : null;
    } catch (_) {
      return null;
    }
  }

  function saveIndex(i) {
    try {
      sessionStorage.setItem(STORAGE_KEY, String(i));
    } catch (_) {}
  }

  function isReload() {
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    return !!(nav && nav.type === 'reload');
  }

  const saved = loadSavedIndex();
  let cur;
  if (saved !== null && !isReload()) {
    cur = saved;
  } else {
    cur = Math.floor(Math.random() * WORDMARKS.length);
    if (saved !== null && WORDMARKS.length > 1 && cur === saved) {
      cur = (cur + 1) % WORDMARKS.length;
    }
    saveIndex(cur);
  }
  setSrc(WORDMARKS[cur]);
  applyFill(cur);

  // Defer preloading the remaining wordmarks until after load/idle so they don't
  // compete with first paint or fetch unused light/dark variants.
  function preloadOthers() {
    const isDark = document.documentElement.getAttribute('data-theme-scheme') === 'dark';
    WORDMARKS.forEach((entry, idx) => {
      if (idx === cur) return;
      const src = typeof entry === 'string' ? entry : (isDark ? entry.dark : entry.light);
      const p = new Image();
      p.src = src;
    });
  }
  const schedulePreload = () => {
    if ('requestIdleCallback' in window) requestIdleCallback(preloadOthers, { timeout: 1500 });
    else setTimeout(preloadOthers, 300);
  };
  if (document.readyState === 'complete') schedulePreload();
  else window.addEventListener('load', schedulePreload, { once: true });

  let animating = false;       // a morph or the load-tease currently owns the filter
  let hovering = false;        // pointer over / keyboard focus on the mark
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function pickNext() {
    return (cur + 1) % WORDMARKS.length;   // step through the cycle, in order
  }

  // ---- hover / focus shimmer ----------------------------------------------
  // The warp at low amplitude, kept subtly alive. Eases in while hovering and
  // out when you leave, then self-stops — no idle work once it's crisp at rest.
  let shimmerScale = 0;        // current eased displacement
  let shimmerRAF = 0;

  function shimmerLoop(now) {
    if (animating) { shimmerRAF = 0; return; }     // a morph/tease took over the filter
    const target = hovering ? HOVER_SCALE : 0;
    shimmerScale += (target - shimmerScale) * 0.18;

    if (!hovering && shimmerScale < 0.1) {         // settled back to crisp rest
      disp.setAttribute('scale', '0');
      setWarp(false);
      shimmerScale = 0;
      shimmerRAF = 0;
      return;
    }

    const breathe = 0.75 + 0.25 * Math.sin(now * 0.006);   // amplitude breathes
    const crawl = 0.012 + 0.004 * Math.sin(now * 0.004);   // noise field drifts
    disp.setAttribute('scale', (shimmerScale * breathe).toFixed(2));
    turb.setAttribute('baseFrequency', crawl.toFixed(4));
    setWarp(true);
    shimmerRAF = requestAnimationFrame(shimmerLoop);
  }

  function startShimmer() {
    if (animating || reduce.matches || shimmerRAF) return;
    shimmerRAF = requestAnimationFrame(shimmerLoop);
  }

  function setHover(state) {
    hovering = state;
    startShimmer();            // ramps the shimmer in, or lets the loop ease it out
  }

  // ---- click morph --------------------------------------------------------
  function morph() {
    if (animating || WORDMARKS.length < 2) return;
    animating = true;
    const to = pickNext();
    saveIndex(to);

    // reduced-motion: skip the warp, do a quick clean crossfade
    if (reduce.matches) {
      img.style.transition = 'opacity .18s ease';
      img.style.opacity = '0';
      setTimeout(() => {
        setSrc(WORDMARKS[to]);
        applyFill(to);
        img.style.opacity = '1';
        cur = to;
        setTimeout(() => { img.style.transition = ''; animating = false; }, 180);
      }, 180);
      return;
    }

    const start = performance.now();
    let swapped = false;
    setWarp(true);

    function frame(now) {
      let p = (now - start) / DURATION;
      if (p > 1) p = 1;
      const peak = 1 - Math.abs(p - 0.5) * 2;        // 0 at ends, 1 at middle
      disp.setAttribute('scale', (peak * PEAK_SCALE).toFixed(1));
      turb.setAttribute('baseFrequency', (0.008 + peak * 0.02).toFixed(4));

      if (!swapped && p >= 0.5) {                    // swap under maximum distortion
        setSrc(WORDMARKS[to]);
        applyFill(to);
        swapped = true;
      }

      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        disp.setAttribute('scale', '0');
        cur = to;
        animating = false;
        if (hovering) { shimmerScale = 0; startShimmer(); }  // ease back into the hover shimmer
        else setWarp(false);                                 // crisp at rest
      }
    }
    requestAnimationFrame(frame);
  }

  // ---- one-time post-load wobble ------------------------------------------
  // A single low warp pulse so touch users (no hover) still see it's interactive.
  function teaseOnce() {
    if (animating || hovering || reduce.matches) return;
    animating = true;
    setWarp(true);
    turb.setAttribute('baseFrequency', '0.012');
    const start = performance.now();
    function step(now) {
      let p = (now - start) / TEASE_DURATION;
      if (p > 1) p = 1;
      disp.setAttribute('scale', (Math.sin(p * Math.PI) * TEASE_SCALE).toFixed(1));  // 0→peak→0
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        disp.setAttribute('scale', '0');
        animating = false;
        if (hovering) { shimmerScale = 0; startShimmer(); }
        else setWarp(false);
      }
    }
    requestAnimationFrame(step);
  }

  // <button> handles Enter/Space natively (fires click), so a click listener suffices.
  stage.addEventListener('click', morph);
  stage.addEventListener('mouseenter', () => setHover(true));
  stage.addEventListener('mouseleave', () => setHover(false));
  stage.addEventListener('focus', () => setHover(true));
  stage.addEventListener('blur', () => setHover(false));

  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    const latest = loadSavedIndex();
    if (latest !== null && latest !== cur) {
      cur = latest;
      setSrc(WORDMARKS[cur]);
      applyFill(cur);
    }
  });

  if (!reduce.matches) setTimeout(teaseOnce, TEASE_DELAY);
})();
