import Swiper from "swiper";

type Transition = {
  seek: (progress: number) => void;
  dispose: () => void;
};

export function mobileCollection(
  section: HTMLElement,
  last: number,
  current: () => number,
  present: (index: number) => void,
  preview: (index: number, direction: number) => Transition,
  motion: MediaQueryList,
) {
  // Swiper moves a single track. Its position drives the existing layered artwork.
  const track = document.createElement("div");
  track.className = "swiper-wrapper";
  track.setAttribute("aria-hidden", "true");
  for (let i = 0; i <= last; i++) {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";
    track.append(slide);
  }
  const pin = section.querySelector<HTMLElement>(".collection-pin")!;
  const article = pin.querySelector("article")!;
  pin.append(track);

  let frame = 0;
  let pending: Transition | undefined;
  let target = -1;
  let entry = 0;
  let released = false;
  let startY = 0;
  let entryTimer = 0;
  let transitionTimer = 0;
  let resizePending = false;
  let travel = section.offsetHeight - pin.offsetHeight;
  const slider = new Swiper(pin, {
    direction: "vertical",
    touchEventsTarget: "container",
    initialSlide: current(),
    speed: motion.matches ? 1250 : 0,
    touchReleaseOnEdges: true,
    threshold: 0,
    preventInteractionOnTransition: true,
    touchStartPreventDefault: false,
    longSwipesRatio: .11,
    simulateTouch: false,
    resizeObserver: false,
    updateOnWindowResize: false,
  });

  function resetPreview() {
    cancelAnimationFrame(frame);
    frame = 0;
    pending?.dispose();
    pending = undefined;
    target = -1;
  }

  function paint() {
    frame = 0;
    if (slider.destroyed || !motion.matches || !slider.height) return;
    const offset = -slider.getTranslate() / slider.height - current();
    const movingToSlide = slider.animating && slider.activeIndex !== current();
    const next = movingToSlide ? slider.activeIndex
      : current() + (Math.abs(offset) < .001 ? 0 : Math.sign(offset));
    if (next !== target) {
      resetPreview();
      if (next >= 0 && next <= last && next !== current()) {
        target = next;
        pending = preview(next, Math.sign(next - current()));
      }
    }
    if (pending) pending.seek(Math.abs(offset / (target - current())));
    if (slider.animating) frame = requestAnimationFrame(paint);
  }

  function schedulePaint() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function finish() {
    window.clearTimeout(transitionTimer);
    resetPreview();
    if (current() !== slider.activeIndex) present(slider.activeIndex);
    if (resizePending) {
      resizePending = false;
      slider.update();
    }
    updatePan();
    alignEdge();
  }

  function updatePan() {
    if (!slider.enabled) {
      delete section.dataset.pan;
      return;
    }
    const index = slider.activeIndex;
    const pan = index === 0 ? "start" : index === last ? "end" : "inside";
    if (section.dataset.pan !== pan) section.dataset.pan = pan;
  }

  // A cancelled CSS transition never emits the transitionend Swiper waits for.
  function completeInterruptedSlide() {
    if (!slider.animating || slider.destroyed) return;
    slider.setTransition(0);
    slider.setTranslate(-slider.snapGrid[slider.activeIndex]);
    track.dispatchEvent(new Event("transitionend"));
  }
  function watchTransition() {
    section.dataset.pan = "inside";
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(completeInterruptedSlide, (slider.params.speed ?? 0) + 160);
  }
  function onCancel(event: TransitionEvent) {
    if (event.target === track && event.propertyName === "transform") completeInterruptedSlide();
  }
  track.addEventListener("transitioncancel",onCancel);
  slider.on("transitionStart",watchTransition);
  slider.on("setTranslate", schedulePaint);
  slider.on("transitionEnd", finish);

  // Only intercept momentum arriving from outside. No scroll jumps between products.
  function cancelEntry() {
    window.clearTimeout(entryTimer);
    released = false;
    entry = 0;
  }
  // Both edges share the same sticky image. Move the underlying page only
  // inside this interval so the next outward swipe can leave immediately.
  function alignEdge() {
    if (!slider.enabled || (current() !== 0 && current() !== last)) return;
    const bounds = section.getBoundingClientRect();
    const end = bounds.bottom - pin.offsetHeight;
    if (bounds.top > 1 || end < -1) return;
    const delta = current() === 0 ? bounds.top : end;
    if (Math.abs(delta) > 1) window.scrollBy({top:delta,behavior:"instant"});
  }
  function begin(event: TouchEvent) {
    if (entry) alignEdge();
    cancelEntry();
    if (event.touches.length !== 1 || document.body.style.overflow === "hidden") return;
    startY = event.touches[0].clientY;
    const bounds = section.getBoundingClientRect();
    if (bounds.top > 1) entry = 1;
    else if (bounds.bottom < pin.offsetHeight - 1) entry = -1;
  }
  function release(event: TouchEvent) {
    if (!entry || (startY - event.changedTouches[0].clientY) * entry < 5) {
      cancelEntry();
      return;
    }
    released = true;
    sync();
  }
  function sync() {
    const bounds = section.getBoundingClientRect();
    // While the scene rises into view its text crosses both fixed controls.
    const crossing = bounds.top > 1 && bounds.top < pin.offsetHeight &&
      bounds.top + article.offsetTop < window.innerHeight - 16;
    section.toggleAttribute("data-copy-crossing", crossing);
    const end = bounds.bottom - pin.offsetHeight;
    const previousTravel = travel;
    travel = section.offsetHeight - pin.offsetHeight;
    // A smaller viewport can move the bottom boundary above the active slide.
    // Keep the reverse gesture on that slide instead of treating it as an exit.
    if (slider.enabled && travel !== previousTravel && !entry &&
        (end < -1 || (current() === last && Math.abs(bounds.top + previousTravel) <= 1))) {
      window.scrollBy({top:end, behavior:"instant"});
      return;
    }
    const outside = bounds.top > 1 ? 1 : end < -1 ? -1 : 0;
    if (entry && released) {
      window.clearTimeout(entryTimer);
      entryTimer = window.setTimeout(cancelEntry, 220);
    }
    // Settle at the entry edge after release, with the scene already pinned.
    // The midpoint also catches a long drag before it can leave the runway.
    const arriving = entry !== 0 && outside !== entry;
    if (arriving) {
      const delta = entry > 0 ? bounds.top : end;
      if (Math.abs(delta) > 1 && (released || Math.abs(delta) > travel / 2)) {
        window.scrollBy({top:delta,behavior:"instant"});
      }
    }
    const pinned = !outside || arriving;
    if (pinned && !slider.enabled) slider.enable();
    if (!pinned && slider.enabled) slider.disable();
    if (!pinned) {
      const edge = outside > 0 ? 0 : last;
      if (current() !== edge || slider.activeIndex !== edge || slider.animating) {
        completeInterruptedSlide();
        resetPreview();
        slider.slideTo(edge,0,false,true);
        if (current() !== edge) present(edge);
      }
    }
    if (!slider.animating) updatePan();
  }
  function resize() {
    if (slider.animating) resizePending = true;
    else slider.update();
    sync();
  }
  function select(index: number) {
    if (slider.animating || index === current()) return;
    if (!slider.enabled) {
      const bounds = section.getBoundingClientRect();
      const delta = bounds.top > 0 ? bounds.top : bounds.bottom - pin.offsetHeight;
      window.scrollBy({top:delta,behavior:"instant"});
      sync();
    }
    slider.slideTo(index);
  }
  function blockDuringTransition(event: TouchEvent) {
    if (slider.animating && event.touches.length === 1 && event.cancelable) event.preventDefault();
  }

  document.addEventListener("touchstart",begin,{passive:true});
  document.addEventListener("touchend",release,{passive:true});
  document.addEventListener("touchcancel",cancelEntry);
  section.addEventListener("touchmove",blockDuringTransition,{passive:false});
  window.addEventListener("resize",resize);
  function destroy() {
    resetPreview();
    cancelEntry();
    window.clearTimeout(transitionTimer);
    track.removeEventListener("transitioncancel",onCancel);
    document.removeEventListener("touchstart",begin);
    document.removeEventListener("touchend",release);
    document.removeEventListener("touchcancel",cancelEntry);
    section.removeEventListener("touchmove",blockDuringTransition);
    window.removeEventListener("resize",resize);
    slider.destroy(true,false);
    track.remove();
    pin.style.removeProperty("touch-action");
    section.removeAttribute("data-copy-crossing");
    delete section.dataset.pan;
  }
  return {sync,select,destroy};
}
