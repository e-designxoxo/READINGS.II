/* Entrance V4 — a click-driven, three-act gate. No scroll hijacking. */
(() => {
  "use strict";
  const html = document.documentElement;
  const gate = document.getElementById("accueil");
  const scene = gate?.querySelector(".scene");
  const enter = document.getElementById("enter-library");
  const skip = document.getElementById("skip-entrance");
  const home = document.getElementById("fields");
  const replay = document.getElementById("replay-entrance");
  if (!gate || !scene || !enter || !skip || !home) {
    html.classList.remove("entrance-pending", "entrance-bypass");
    return;
  }
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  // Edit this single value to calibrate the complete cinematic sequence.
  const DURATION = 2100;
  const KEY = "bibliothecae.entrance.v1";
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => n * n * (3 - 2 * n);
  const phase = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const lerp = (a, b, t) => a + (b - a) * t;
  const put = (name, value) => scene.style.setProperty("--" + name, value);
  let frame = 0, running = false, active = false;
  function paint(p) {
    // I — Approach the engraving.
    const approach = phase(p, 0, .56), titleOut = phase(p, .035, .28);
    put("zoom", (1 + .21 * approach).toFixed(4));
    put("shift", (-30 * approach).toFixed(2) + "px");
    put("copy-opacity", (1 - titleOut).toFixed(4));
    put("copy-y", (-23 * titleOut).toFixed(2) + "px");
    // II — Engraved textures approach from the sides, rising as they soften.
    const sweep = phase(p, .09, .59), veil = phase(p, .06, .32) * (1 - phase(p, .56, .82));
    put("left-x", lerp(-113, 15, sweep).toFixed(2) + "%");
    put("right-x", lerp(113, -15, sweep).toFixed(2) + "%");
    put("veil-y", lerp(14, -12, sweep).toFixed(2) + "%");
    put("veil-opacity", veil.toFixed(4));
    put("veil-blur", lerp(27, 9, sweep).toFixed(2) + "px");
    put("art-opacity", (1 - phase(p, .39, .79)).toFixed(4));
    // III — Ivory paper washes through the image, then dissolves into the dashboard.
    put("paper-opacity", phase(p, .46, .82).toFixed(4));
    put("skip-color", p > .65 ? "#10263e" : "#f8f5ed");
    gate.style.setProperty("--gate-opacity", (1 - phase(p, .81, 1)).toFixed(4));
  }
  const top = () => window.scrollTo({top:0,left:0,behavior:"instant"});
  function finish({focus = true, remember = true} = {}) {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; running = false; active = false;
    gate.hidden = true;
    gate.classList.remove("entrance-running");
    html.classList.remove("entrance-active", "entrance-pending", "entrance-bypass");
    html.classList.add("entrance-entered");
    home.inert = false;
    home.removeAttribute("aria-hidden");
    enter.removeAttribute("aria-disabled");
    if (remember) try { sessionStorage.setItem(KEY, "1"); } catch {}
    top();
    if (focus) home.focus({preventScroll:true});
  }
  function show() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; running = false; active = true;
    gate.hidden = false;
    gate.classList.remove("entrance-running");
    html.classList.remove("entrance-entered", "entrance-bypass", "entrance-pending");
    html.classList.add("entrance-active");
    home.inert = true;
    home.setAttribute("aria-hidden","true");
    enter.removeAttribute("aria-disabled");
    paint(0);
    top();
    enter.focus({preventScroll:true});
  }
  function start(e) {
    e?.preventDefault();
    if (!active || running) return;
    if (motion.matches) { finish(); return; }
    running = true;
    gate.classList.add("entrance-running");
    enter.setAttribute("aria-disabled", "true");
    const startTime = performance.now();
    const tick = now => {
      if (!active || !running) return;
      const p = clamp((now - startTime) / DURATION);
      paint(p);
      if (p >= 1) finish();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  enter.addEventListener("click",start);
  skip.addEventListener("click",e => { e.preventDefault(); if(active)finish(); });
  document.addEventListener("keydown",e => {
    if(active && e.key === "Escape"){e.preventDefault();finish()}
  });
  motion.addEventListener?.("change",e=>{if(e.matches && running)finish()});
  // The logo is now a home action, rather than a link back to the opening art.
  const today = home.querySelector('.biblio-nav [data-view="room"]');
  home.querySelector(".biblio-brand")?.addEventListener("click",e=>{e.preventDefault();today?.click();top()});
  replay?.addEventListener("click",()=>{today?.click();show()});
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
  if(seen || ["#fields","#international-law"].includes(location.hash))finish({focus:false,remember:false});
  else show();
})();
