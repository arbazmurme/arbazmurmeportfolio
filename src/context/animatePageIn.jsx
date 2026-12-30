const CURTAIN_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const PAGE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

let activeTimers = [];
let curtainClosed = false;

const addTimer = (fn, delay) => {
  const id = window.setTimeout(fn, delay);
  activeTimers.push(id);
  return id;
};

export const clearTransitionTimers = () => {
  for (const id of activeTimers) {
    window.clearTimeout(id);
  }
  activeTimers = [];
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getElements = () => ({
  root: document.getElementById("obsidian-transition-root"),
  top: document.getElementById("obsidian-panel-top"),
  bottom: document.getElementById("obsidian-panel-bottom"),
  seam: document.getElementById("obsidian-amber-seam"),
  monogram: document.getElementById("obsidian-monogram"),
  shell: document.getElementById("page-transition-shell"),
});

export const resetOverlayImmediate = () => {
  clearTransitionTimers();
  curtainClosed = false;
  const { root, top, bottom, seam, monogram, shell } = getElements();
  if (top) {
    top.style.transition = "none";
    top.style.transform = "translate3d(0, -102%, 0)";
  }
  if (bottom) {
    bottom.style.transition = "none";
    bottom.style.transform = "translate3d(0, 102%, 0)";
  }
  if (seam) {
    seam.style.transition = "none";
    seam.style.opacity = "0";
    seam.style.transform = "translateY(-50%) scaleX(0)";
  }
  if (monogram) {
    monogram.style.transition = "none";
    monogram.style.opacity = "0";
    monogram.style.transform = "translate(-50%, -50%) scale(0.92)";
  }
  if (root) {
    root.style.visibility = "hidden";
    root.style.pointerEvents = "none";
  }
  if (shell) {
    shell.style.transition = "none";
    shell.style.opacity = "1";
    shell.style.filter = "blur(0px)";
    shell.style.transform = "translate3d(0, 0, 0)";
  }
};

export const animatePageIn = () => {
  if (typeof window === "undefined") return;

  const { root, top, bottom, seam, monogram, shell } = getElements();
  const reduced = prefersReducedMotion();

  if (reduced) {
    resetOverlayImmediate();
    return;
  }

  // Smooth blur-to-clear & slight upward entrance for incoming page
  if (shell) {
    shell.style.transition = "none";
    shell.style.opacity = "0";
    shell.style.filter = "blur(6px)";
    shell.style.transform = "translate3d(0, 12px, 0)";
    void shell.offsetHeight;
    shell.style.transition = `opacity 420ms ${PAGE_EASE}, filter 420ms ${PAGE_EASE}, transform 420ms ${PAGE_EASE}`;
    shell.style.opacity = "1";
    shell.style.filter = "blur(0px)";
    shell.style.transform = "translate3d(0, 0, 0)";
  }

  // If navigated via TransitionLink, open the closed obsidian curtain smoothly
  if (curtainClosed && root && top && bottom) {
    clearTransitionTimers();
    curtainClosed = false;

    if (monogram) {
      monogram.style.transition = `opacity 180ms ease-out, transform 200ms ease-out`;
      monogram.style.opacity = "0";
      monogram.style.transform = "translate(-50%, -50%) scale(0.96)";
    }
    if (seam) {
      seam.style.transition = `opacity 220ms ease-out, transform 260ms ${CURTAIN_EASE}`;
      seam.style.opacity = "0";
      seam.style.transform = "translateY(-50%) scaleX(0)";
    }

    addTimer(() => {
      top.style.transition = `transform 430ms ${CURTAIN_EASE}`;
      bottom.style.transition = `transform 430ms ${CURTAIN_EASE}`;
      top.style.transform = "translate3d(0, -102%, 0)";
      bottom.style.transform = "translate3d(0, 102%, 0)";
    }, 60);

    addTimer(() => {
      root.style.visibility = "hidden";
      root.style.pointerEvents = "none";
    }, 510);
  }
};

export const animatePageOut = (href, router) => {
  if (typeof window === "undefined") {
    router.push(href);
    return;
  }

  if (prefersReducedMotion()) {
    router.push(href);
    return;
  }

  const { root, top, bottom, seam, monogram, shell } = getElements();
  if (!root || !top || !bottom) {
    router.push(href);
    return;
  }

  clearTransitionTimers();
  curtainClosed = true;

  // 1. Gently fade and blur outgoing page
  if (shell) {
    shell.style.transition = "opacity 220ms ease-out, filter 220ms ease-out";
    shell.style.opacity = "0.35";
    shell.style.filter = "blur(4px)";
  }

  // 2. Prepare overlay & close top/bottom obsidian panels toward center
  root.style.visibility = "visible";
  root.style.pointerEvents = "auto";

  top.style.transition = "none";
  bottom.style.transition = "none";
  top.style.transform = "translate3d(0, -102%, 0)";
  bottom.style.transform = "translate3d(0, 102%, 0)";

  if (seam) {
    seam.style.transition = "none";
    seam.style.opacity = "0";
    seam.style.transform = "translateY(-50%) scaleX(0)";
  }
  if (monogram) {
    monogram.style.transition = "none";
    monogram.style.opacity = "0";
    monogram.style.transform = "translate(-50%, -50%) scale(0.92)";
  }

  void root.offsetHeight;

  top.style.transition = `transform 300ms ${CURTAIN_EASE}`;
  bottom.style.transition = `transform 300ms ${CURTAIN_EASE}`;
  top.style.transform = "translate3d(0, 0%, 0)";
  bottom.style.transform = "translate3d(0, 0%, 0)";

  // 3. Reveal glowing amber seam & AM monogram briefly at center
  addTimer(() => {
    if (seam) {
      seam.style.transition = `opacity 160ms ease-out, transform 200ms ${PAGE_EASE}`;
      seam.style.opacity = "1";
      seam.style.transform = "translateY(-50%) scaleX(1)";
    }
    if (monogram) {
      monogram.style.transition = `opacity 180ms ease-out, transform 200ms ${PAGE_EASE}`;
      monogram.style.opacity = "1";
      monogram.style.transform = "translate(-50%, -50%) scale(1)";
    }
  }, 160);

  // 4. Push next route once curtain & monogram are in place (~360ms)
  addTimer(() => {
    router.push(href);
  }, 360);

  // Fail-safe: never leave curtain stuck if navigation is aborted/same-route
  addTimer(() => {
    if (curtainClosed) {
      animatePageIn();
    }
  }, 1200);
};
