import { scenes, drawLayer } from "./collectionLayers";
import { products } from "./data/collection";

const sources = products.map(product => product.image);

export function collectionCtaFrames(direction: number, entering: boolean): Keyframe[] {
  const sign = entering ? direction : -direction;
  const rest = {opacity:1, transform:"none"};
  const moving = {opacity:1, transform:`translate(${sign * 14}px, 5px) rotate(${sign * 3}deg) scale(.97)`};
  const hidden = {opacity:0, transform:`translate(${sign * 36}px, 14px) rotate(${sign * 7}deg) scale(.92)`};

  return entering
    ? [hidden, {...moving, offset:.35}, rest]
    : [rest, {...moving, offset:.65}, hidden];
}

// Keep the proposed scene inert until the finger commits to it.
export function scrubCollection(
  main: HTMLElement, index: number, direction: number, wipe: Animation,
) {
  const preview = main.cloneNode(true) as HTMLElement;
  preview.querySelectorAll("nav, .wipe").forEach(node => node.remove());
  preview.inert = true;
  preview.dataset.slide = String(index);
  preview.classList.add("collection-preview");
  const product = products[index];
  const scene = scenes[index];
  const heading = preview.querySelector("h2")!;
  heading.textContent = product.title;
  heading.classList.toggle("short", product.title.length <= 5);
  preview.querySelector("p")!.textContent = product.description;
  preview.querySelector("a span")!.textContent = "Consultar por " + product.title;
  const pieces = [scene.main,...scene.accents];
  preview.querySelectorAll<HTMLElement>(".deck div").forEach((node,i) =>
    drawLayer(node,pieces[i],sources,"preview-piece-"+i)
  );
  preview.querySelectorAll<HTMLElement>(".distance div").forEach((node,i) =>
    drawLayer(node,scene.accents[(i+1)%4],sources,"preview-far-"+i)
  );
  main.after(preview);
  main.classList.add("scrubbing");

  // Each animation occupies a subinterval of the same drag, including the background.
  const tracks = [{animation:wipe,start:.04,end:.98,duration:1500}];
  wipe.pause();
  function track(node: Element, start:number, end:number, frames: Keyframe[]) {
    const animation = node.animate(frames,{duration:1000,fill:"both",easing:"ease-in-out"});
    animation.pause();
    tracks.push({animation,start,end,duration:1000});
  }
  const rest = {opacity:1, transform:"none"};
  const parts = [".deck div:first-child", "h2", ".splash", ".distance", "article p"];
  parts.forEach((selector,i) => {
    const offset = [29,12,16,8,6][i]*direction;
    track(main.querySelector(selector)!,[.14,.08,.04,0,0][i],[.68,.56,.53,.38,.34][i],
      [rest,{opacity:0,transform:"translateY("+(-offset)+"vh) scale(.8)"}]);
    track(preview.querySelector(selector)!,[.19,.39,.36,.53,.61][i],[.8,.88,.88,1,1][i],
      [{opacity:0,transform:"translateY("+offset+"vh) scale(.78)"},rest]);
  });
  // Bring the next button in while the circular background is still expanding.
  track(main.querySelector("article a")!, .14, .38, collectionCtaFrames(direction,false));
  track(preview.querySelector("article a")!, .38, .94, collectionCtaFrames(direction,true));
  const accents = preview.querySelectorAll(".deck div:not(:first-child)");
  main.querySelectorAll(".deck div:not(:first-child)").forEach((node,i) => {
    const x = i%2 ? 24 : -24;
    track(node,0,.33+i*.04,[rest,{opacity:0,transform:"translateX("+x+"vw) rotate("+x+"deg)"}]);
    track(accents[i],.45+i*.04,1,[{opacity:0,transform:"translateX("+(-x)+"vw) scale(.6)"},rest]);
  });


  function seek(value:number) {
    const progress = Math.max(0,Math.min(1,value));
    for (const {animation,start,end,duration} of tracks) {
      animation.currentTime = duration * Math.max(0,Math.min(1,(progress-start)/(end-start)));
    }
  }
  function dispose() {

    tracks.forEach(({animation}) => animation.cancel());
    preview.remove();
    main.querySelector(".wipe")?.remove();
    main.classList.remove("scrubbing");
  }
  return {seek,dispose};
}
