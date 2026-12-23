/* Three-stage, reversible scroll sequence. No dependencies or scroll hijacking. */
(() => {
  const track = document.querySelector(".journey");
  const scene = document.querySelector(".scene");
  const link = document.querySelector(".scroll-link");
  if (!track || !scene) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => n * n * (3 - 2 * n);
  const phase = (p, start, end) => ease(clamp((p - start) / (end - start)));
  const lerp = (a, b, t) => a + (b - a) * t;
  let frame = 0;
  const put = (name, value) => scene.style.setProperty("--" + name, value);
  function paint() {
    frame = 0;
    if (reduced.matches) return;
    const rect = track.getBoundingClientRect();
    const travel = Math.max(1, track.offsetHeight - scene.offsetHeight);
    const p = clamp(-rect.top / travel);
    // I: approach the sculpture; the title dissolves.
    const approach = phase(p, 0, .58);
    const titleOut = phase(p, .055, .32);
    put("zoom", (1 + .21 * approach).toFixed(4));
    put("shift", (-30 * approach).toFixed(2) + "px");
    put("copy-opacity", (1 - titleOut).toFixed(4));
    if (link) {
      link.tabIndex = titleOut > .95 ? -1 : 0;
      link.style.pointerEvents = titleOut > .95 ? "none" : "";
    }
    put("copy-y", (-23 * titleOut).toFixed(2) + "px");
    // II: magnified engraved details sweep from opposite sides and rise.
    const sweep = phase(p, .12, .59);
    const veilIn = phase(p, .08, .35);
    const veilOut = phase(p, .59, .87);
    put("left-x", lerp(-113, 15, sweep).toFixed(2) + "%");
    put("right-x", lerp(113, -15, sweep).toFixed(2) + "%");
    put("veil-y", lerp(14, -12, sweep).toFixed(2) + "%");
    put("veil-opacity", (veilIn * (1 - veilOut)).toFixed(4));
    put("veil-blur", lerp(27, 9, sweep).toFixed(2) + "px");
    put("art-opacity", (1 - phase(p, .43, .81)).toFixed(4));
    // III: paper fibres resolve into the identical background of the next section.
    put("paper-opacity", phase(p, .45, .82).toFixed(4));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function configure() {
    document.documentElement.classList.toggle("motion-enabled", !reduced.matches);
    if (reduced.matches) {
      scene.removeAttribute("style");
      if (link) { link.tabIndex = 0; link.style.pointerEvents = ""; }
    } else schedule();
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  reduced.addEventListener?.("change", configure);
  configure();
})();
