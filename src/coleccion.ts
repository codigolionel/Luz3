import { mobileCollection } from "./mobileCollection";
import { collectionCtaFrames, scrubCollection } from "./collectionScrub";
import { scenes, drawLayer } from "./collectionLayers";
import { products } from "./data/collection";
import { whatsappLink } from "./lib/whatsapp";

export function mountCollection(main: HTMLElement) {
  const section = main.closest<HTMLElement>("#products")!;
  section.style.setProperty("--travel", (products.length * 85) + "svh");
  const deck = main.querySelector<HTMLElement>(".deck")!;

  const copy = main.querySelector("article")!;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const colors = [
    ["#8055b3", "#251036", "#51307d"],
    ["#60748b", "#101825", "#31465d"],
    ["#af416c", "#400b27", "#811641"],
    ["#9d6249", "#2f1410", "#643024"],
    ["#d96294", "#691b40", "#a63768"],
  ];

  const splash = document.createElement("div");
  splash.className = "splash";
  splash.setAttribute("aria-hidden","true");
  main.prepend(splash);
  const distance = document.createElement("div");
  distance.className = "distance";
  distance.setAttribute("aria-hidden","true");
  main.prepend(distance);
  const far = Array.from({length:4}, () => {
    const item = document.createElement("div");
    distance.append(item);
    return item;
  });

  function revealBackground(index: number, direction: number, animate: boolean, manual = false) {
    const paint = (node: HTMLElement) => {
      node.style.setProperty("--light",colors[index][0]);
      node.style.setProperty("--shade",colors[index][1]);
      node.style.setProperty("--tone",colors[index][2]);
    };
    if (!animate) {
      main.querySelectorAll(".wipe").forEach(node => node.remove());
      paint(main);
      return;
    }
    const circle = document.createElement("div");
    circle.className = "wipe";
    paint(circle);
    main.append(circle);
    const origin = manual ? "100% 100%" : (direction > 0 ? "78% 74%" : "22% 74%");
    // CSS measures circle percentages against the diagonal divided by sqrt(2).
    const radius = manual ? "142%" : "115%";
    const wipe = circle.animate([
      {clipPath:"circle(0% at " + origin + ")"},
      {clipPath:"circle(" + radius + " at " + origin + ")"}
    ],{duration:1500,easing:manual ? "linear" : "cubic-bezier(.42,0,.25,1)"});
    if (manual) {
      wipe.effect?.updateTiming({fill:"both"});
      return wipe;
    }
    wipe.onfinish = () => {
      if (circle.isConnected) {
        paint(main);
        circle.remove();
      }
    };
  }

  const sources = products.map(product => product.image);
  const title = main.querySelector("h2")!;
  const link = copy.querySelector("a")!;
  const description = copy.querySelector("p")!;
  const layers = Array.from({length:5}, () => {
    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden","true");
    deck.append(layer);
    return layer;
  });

  const nav = main.querySelector("nav")!;
  const thumbnails = products.map(({image,title},index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label",title);
    button.title = title;
    const thumbnail = new Image();
    thumbnail.src = image;
    thumbnail.alt = "";
    button.append(thumbnail);
    button.onclick = () => {
      jump(index);
    };
    nav.append(button);
    return button;
  });

  let current = 0;
  const touchScreen = matchMedia("(pointer: coarse)");
  let change = 0;
  const ease = "cubic-bezier(.18,.68,.2,1)";
  function show(index: number) {
    const direction = Math.sign(index - current) || 1;
    current = index;
    thumbnails.forEach((button,i) => button.setAttribute("aria-pressed",String(i === current)));
    const ticket = ++change;
    revealBackground(current, direction, motion.matches && ticket > 1);
    if (!motion.matches || ticket === 1) {
      render(direction);
      return;
    }

    const outgoing = [...layers,title,description,link,...far,splash].map((node,i) => {
      const opacity = getComputedStyle(node).opacity;
      node.getAnimations().filter(animation => !(animation instanceof CSSAnimation)).forEach(animation => animation.cancel());
      if (node === link) {
        return link.animate(collectionCtaFrames(direction,false), {
          duration:490, easing:"ease-in-out", fill:"forwards",
        });
      }
      return node.animate([
        {opacity},
        {opacity:0,transform:"translateY("+ (-direction * (i < 5 ? 12 : 5)) +"vh) scale(.91)"}
      ],{duration:490,easing:"ease-in",fill:"forwards"});
    });
    outgoing[0].onfinish = () => {
      if (change === ticket) render(direction);
    };
  }

  function render(direction:number, animate = motion.matches) {
    const product = products[current];
    const scene = scenes[current];
    main.dataset.slide = String(current);
    splash.getAnimations().forEach(animation => animation.cancel());
    if (animate) {
      splash.animate([
        {opacity:0,transform:"scale(.18) translateY(12%)"},
        {opacity:1,transform:"scale(1)"}
      ],{duration:1650,delay:150,easing:ease,fill:"backwards"});
    }


    far.forEach((item,i) => {
      item.getAnimations().forEach(animation => animation.cancel());
      drawLayer(item,scene.accents[(i+1)%4],sources,"far-"+i);
      if (animate) item.animate([
        {opacity:0,transform:"translateY(18px) scale(.6)"},
        {opacity:.37,transform:"none"}
      ],{duration:1550,delay:160+i*105,easing:ease,fill:"backwards"});
    });
    title.textContent = product.title;
    title.classList.toggle("short", product.title.length <= 5);
    description.textContent = product.description;
    link.querySelector("span")!.textContent = "Consultar por " + product.title;
    link.href = whatsappLink(product.inquiry);
    [scene.main,...scene.accents].forEach((detail,i) =>
      drawLayer(layers[i],detail,sources,"detail-"+i)
    );
    [...layers,title,description,link].forEach((node,i) => {
      node.getAnimations().filter(animation => !(animation instanceof CSSAnimation)).forEach(animation => animation.cancel());
      if (!animate) return;
      if (node === link) {
        link.animate(collectionCtaFrames(direction,true), {
          duration:620, delay:210, easing:ease, fill:"backwards",
        });
        return;
      }
      const x = [9,15,-18,24,-24,0,-5,5][i];
      const y = [19,8,15,-12,-15,6,5,5][i] * direction;
      const angle = [12,-26,24,32,-34,0,-4,4][i] * direction;
      node.animate([
        {opacity:0,transform:"translate("+x+"vw,"+y+"vh) rotate("+angle+"deg) scale("+(i<5?.76:.98)+")"},
        {opacity:1,transform:"none"}
      ],{duration:i<5?1470:1050,delay:[0,200,300,370,430,50,280,400][i],easing:ease,fill:"backwards"});
    });
  }

  const last = products.length - 1;
  let mobile: ReturnType<typeof mobileCollection> | undefined;

  function present(index: number) {
    current = index;
    change++;
    revealBackground(index, 1, false);
    render(1, false);
    thumbnails.forEach((button,i) => button.setAttribute("aria-pressed", String(i === index)));
  }

  function jump(index: number) {
    if (mobile) return mobile.select(index);
    const start = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - main.offsetHeight;
    window.scrollTo({top:start + travel * (index + .5) / products.length, behavior:"instant"});
    sync();
  }

  function sync() {
    if (mobile) return mobile.sync();
    const top = section.getBoundingClientRect().top;
    if (top > innerHeight * .85 && !change) return;
    const range = Math.max(1, section.offsetHeight - main.offsetHeight);
    const index = Math.min(last, Math.max(0, Math.floor(-top * products.length / range)));
    if (!change || index !== current) show(index);
  }

  function configure() {
    mobile?.destroy();
    mobile = undefined;
    if (touchScreen.matches) {
      present(section.getBoundingClientRect().top < -3 ? last : 0);
      mobile = mobileCollection(section, last, () => current, present, (index,direction) => {
        const wipe = revealBackground(index, direction, true, true)!;
        return scrubCollection(main,index,direction,wipe);
      },motion);
    }
    sync();
  }
  nav.onkeydown = event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const index = Math.max(0, Math.min(products.length-1,current + (event.key === "ArrowLeft" ? -1 : 1)));
    jump(index);
    thumbnails[index].focus({preventScroll:true});
  };
  window.addEventListener("scroll",sync,{passive:true});
  touchScreen.addEventListener("change",configure);
  window.addEventListener("resize",sync);
  configure();

  function parallax(x=0,y=0) {
    const unit = Math.min(innerWidth/1200,1.4);
    [...layers,title,description,link].forEach((node,i) => {
      const depth = [23,-39,48,78,-66,-16,10,-12][i] * unit;
      node.style.translate = (x*depth)+"px "+(y*depth*.64)+"px";
    });
    far.forEach((item,i) => {
      const shift = (i%2 ? 8 : 5)*unit;
      item.style.translate = (-x*shift)+"px "+(-y*shift)+"px";
    });
    splash.style.translate = (-x*25*unit)+"px "+(-y*14*unit)+"px";
    layers[0].style.rotate = (x*4)+"deg";
  }
  main.onpointermove = event => {
    if (motion.matches && event.pointerType === "mouse") {
      parallax(2*event.clientX/innerWidth-1,2*event.clientY/innerHeight-1);
    }
  };
  main.onpointerleave = () => parallax();
  const reset = () => parallax();
  motion.addEventListener("change",reset);

  return () => {
    change++;
    mobile?.destroy();
    touchScreen.removeEventListener("change",configure);
    window.removeEventListener("scroll",sync);
    window.removeEventListener("resize",sync);
    motion.removeEventListener("change",reset);
    main.onpointermove = main.onpointerleave = nav.onkeydown = null;
    main.getAnimations({subtree:true}).forEach(animation => animation.cancel());
    main.querySelectorAll(".wipe").forEach(node => node.remove());
    splash.remove();
    distance.remove();
    deck.replaceChildren();
    nav.replaceChildren();
  };
}
