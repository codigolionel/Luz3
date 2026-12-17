// Coordinates follow the original photographs in a shared 600 × 450 viewBox.
// Each window shows the original pixels through an independently animated SVG mask.
type Detail = [number, string, string];
const wing: Detail = [0,"338 209 73 49","M373 230Q335 199 342 222L346 231 352 235Q342 238 350 252Q361 261 369 242Q380 268 395 248L399 237Q421 210 373 230Z"];
const tulip: Detail = [0,"348 73 66 81","M354 139Q344 123 366 91Q372 74 377 82Q396 65 404 88Q417 75 410 112Q405 137 391 151L374 152Q371 135 354 139Z"];
const flower: Detail = [2,"270 138 78 78","M295 159C292 133 326 133 325 160C350 151 355 185 332 188C347 207 318 225 308 203C297 225 269 207 284 188C263 181 271 151 295 159Z"];
const pearl: Detail = [2,"297 165 26 26","M310 166a12 12 0 1 0 0 24a12 12 0 1 0 0 -24Z"];
const nut: Detail = [4,"276 150 16 16","M278 155L282 151 290 153 291 161 285 165 277 162Z"];
const chip: Detail = [3,"62 15 137 126","M130 16a67 61 0 1 0 0 122a67 61 0 1 0 0 -122Z"];
const dark: Detail = [3,"219 293 160 157","M229 329Q244 302 276 297Q340 288 364 331Q388 379 361 419Q333 457 276 444Q225 432 221 382Q220 344 229 329Z"];
const whiteStriped: Detail = [3,"233 145 153 149","M309 146a75 73 0 1 0 0 146a75 73 0 1 0 0 -146Z"];
const white: Detail = [3,"46 135 167 158","M50 220C46 110 201 109 210 211Q212 265 167 289Q129 282 97 291Q54 274 50 220Z"];
const iceLeft: Detail = [4,"81 81 152 259","M120 233L86 318Q80 333 95 336Q106 337 110 325L141 253Q181 261 199 229Q227 177 229 144Q232 91 186 84Q145 79 124 123L98 184Q87 223 116 240Z"];
const iceRight: Detail = [4,"350 139 140 274","M380 319Q342 307 357 251L383 181Q401 131 443 142Q502 155 483 229L467 286Q455 337 406 329L382 401Q374 416 359 407Q353 404 356 393Z"];
export const scenes: {main:Detail; accents:Detail[]}[] = [
  {
    main:[0,"96 65 425 370",`M136 214L141 202 145 202 143 187 148 180 145 162 147 157 158 171 172 162 181 162Q183 145 201 146Q188 128 188 96L196 96 205 86 215 89 220 98Q214 83 224 82Q247 101 253 129L260 124 269 129Q270 80 294 72Q320 69 325 125L348 122Q371 70 377 82Q396 65 404 88Q417 74 411 107L403 136 414 137 434 156Q441 149 452 148L453 168Q460 171 454 184L468 190 465 195 471 204 465 209 469 216 465 266Q483 266 483 274Q501 274 498 286Q511 287 503 295Q517 302 507 307Q521 315 509 323Q521 334 509 338Q519 351 497 358Q503 372 483 375Q483 389 458 388Q457 402 443 402Q437 414 420 411Q416 422 396 419Q389 430 354 425Q335 437 313 428Q298 434 282 426Q253 434 242 422Q226 425 220 419Q197 420 194 409Q176 411 171 399Q154 400 158 389Q133 388 137 376Q114 373 121 358Q99 351 109 338Q96 329 107 321Q94 315 110 306Q101 296 118 293Q110 283 125 282Q120 270 139 266Z`],
    accents:[wing,tulip,wing,tulip]
  },
  {
    main:[1,"188 87 256 272",`M209 172C162 133 222 65 267 102Q282 115 283 132L292 129 300 117 309 118 313 110 321 121 331 122 344 134 352 138C373 64 477 124 426 182L420 188 429 193 426 202 433 208 431 218 433 224 408 303C381 376 241 370 219 302L197 221 201 212 198 204 205 197 202 190 209 184Z`],
    accents:[chip,white,dark,chip]
  },
  {
    main:[2,"235 106 138 327","M302 256L291 246C205 219 234 107 303 110C385 110 394 230 324 246L313 257 322 429 311 430Z"],
    accents:[flower,pearl,flower,pearl]
  },
  {
    main:dark,
    accents:[whiteStriped,white,chip,whiteStriped]
  },
  {
    main:[4,"218 124 130 283","M252 305Q214 294 222 239Q227 189 243 154Q260 115 309 130Q352 143 343 227L334 272Q326 316 282 310L264 393Q259 408 242 402Q235 400 238 386Z"],
    accents:[nut,nut,iceLeft,iceRight]
  }
];

// The photo is never stretched. The SVG viewport crops each detail in source space.
export function drawLayer(host: HTMLElement, [source,box,path]: Detail, images:string[], id:string) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns,"svg");
  svg.setAttribute("viewBox",box);
  const mask = document.createElementNS(ns,"clipPath");
  mask.id = id;
  const contour = document.createElementNS(ns,"path");
  contour.setAttribute("d",path);
  mask.append(contour);
  const image = document.createElementNS(ns,"image");
  image.setAttribute("href",images[source]);
  image.setAttribute("width","600");
  image.setAttribute("height","450");
  image.setAttribute("clip-path","url(#"+id+")");
  svg.append(mask,image);
  host.replaceChildren(svg);
}
