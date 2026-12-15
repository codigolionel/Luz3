import Lenis from "lenis";
import "lenis/dist/lenis.css";

let instance: Lenis | null = null;
export function startSmoothScroll() {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const setup = () => {
    instance?.destroy();
    instance = preference.matches ? null : new Lenis({
      autoRaf: true,
      anchors: { offset: -96 },
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => Boolean(node.closest('[data-lenis-prevent], [role="dialog"]')),
    });
    syncLock();
  };
  const syncLock = () => {
    if (document.body.style.overflow === "hidden") instance?.stop();
    else instance?.start();
  };
  setup();
  const observer = new MutationObserver(syncLock);
  observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
  preference.addEventListener("change", setup);
  return () => { observer.disconnect(); preference.removeEventListener("change", setup); instance?.destroy(); instance = null; };
}
export function scrollToTarget(target: HTMLElement | number) {
  if (instance) { instance.scrollTo(target, { offset: typeof target === "number" ? 0 : -96 }); return; }
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior, block: "start" });
}
