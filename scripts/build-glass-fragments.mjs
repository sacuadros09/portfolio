// Cuts the approved glass reference into independent fragments for the lab scene.
// The reference stays in private/ (git ignored). The outputs (atlas, still image
// and layout) are committed, so running the site never needs the reference.
//   node scripts/build-glass-fragments.mjs [debug-overlay.png]
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { lightGlass } from "./light-glass.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const SOURCE = `${root}private/glass-reference.png`;
const ATLAS_WIDTH = 2048;
const FLOOR = 4; // background noise level removed so no rectangle shows
const PAD = 3;
// The part of the reference that is shown, so the sculpture fills its box.
const FRAME = { left: 20, top: 71, width: 1080, height: 1230 };

// Blades that touch each other in the reference, traced in image pixels.
// Earlier entries win where two overlap. [depth -1 back … 1 front, detaches, points]
const blades = [
  // hair
  [0.5, 1, "446,223 470,210 500,185 525,160 560,160 628,172 690,186 712,206 665,190 600,185 560,205 520,222 470,229"],
  [0.3, 1, "556,166 590,145 625,131 653,131 636,150 630,174 590,166"],
  [0.6, 1, "566,230 590,232 640,242 680,252 718,253 740,298 700,303 686,305 650,290 610,262"],
  [0.1, 1, "600,185 700,190 716,207 690,206 670,230 668,252 640,242 590,230 560,208"],
  [0.4, 1, "468,258 490,268 520,290 560,301 607,305 575,313 530,311 494,299 478,282"],
  [0.2, 1, "520,300 575,313 640,301 672,299 696,303 650,324 605,330 560,320"],
  [0.5, 1, "348,302 372,289 385,254 415,221 449,197 442,216 420,236 402,268 420,300 396,306 386,342 373,342 370,310"],
  [0.3, 1, "395,300 420,300 442,268 438,290 482,281 452,326 420,356 403,362 402,330"],
  [0.2, 1, "718,253 732,275 750,320 747,351 738,345 731,326 721,352 719,300 740,298"],
  // face outline
  [0.0, 1, "666,342 690,323 720,330 724,360 720,390 726,402 718,424 710,400 698,385 688,368"],
  [0.1, 1, "704,507 712,488 721,450 722,418 740,401 757,404 760,430 747,470 731,507"],
  [0.2, 0, "723,420 719,462 713,506 690,516 660,537 622,551 655,520 682,483 702,440"],
  [0.3, 0, "562,641 590,632 625,604 660,564 681,517 694,504 714,504 702,562 681,592 650,621 620,640 588,644"],
  [-0.3, 0, "648,600 668,584 682,590 682,650 684,700 694,712 672,720 656,734 653,690 653,640"],
  [0.1, 1, "368,420 378,402 396,402 414,418 411,430 406,470 418,514 399,507 379,479 369,445"],
  [0.0, 1, "404,384 421,405 436,418 429,440 426,473 417,445 410,415"],
  [0.2, 0, "431,512 446,525 445,496 467,527 473,564 486,595 499,622 474,603 451,576 442,560"],
  [-0.2, 0, "444,568 455,580 459,615 501,660 516,694 540,755 519,739 489,716 459,691 446,661 444,610"],
  // hood, left
  [0.7, 0, "286,712 315,684 336,664 340,690 361,714 420,744 481,774 531,804 548,820 510,812 450,791 399,771 349,746 311,723"],
  [-0.5, 0, "290,703 300,684 334,644 380,627 447,619 447,650 420,669 380,681 345,691 340,700 328,701"],
  [0.3, 0, "343,789 375,759 401,744 416,771 448,787 400,787"],
  [0.1, 0, "287,713 312,722 311,760 312,777 380,774 381,790 348,805 322,832 298,826 303,740"],
  // hood, right
  [0.7, 0, "596,880 614,849 649,813 690,783 740,743 792,707 801,730 815,778 837,804 815,801 780,794 730,801 680,816 640,836 610,861"],
  [-0.5, 0, "677,647 721,650 761,659 801,671 817,689 820,720 822,760 838,801 824,820 804,800 788,770 778,730 793,710 789,696 764,677 720,663 679,656"],
  [0.0, 0, "686,711 706,714 747,745 721,766 689,787 709,745"],
  [0.2, 0, "685,862 719,824 759,798 801,793 822,816 790,813 751,841 715,850"],
  // shoulders
  [0.8, 1, "826,818 871,829 921,849 966,879 999,914 986,942 974,926 959,918 901,927 841,952 770,977 799,944 829,899 844,860 844,830"],
  [0.4, 1, "673,1052 689,999 703,929 706,889 728,859 749,839 789,823 826,818 846,835 846,866 826,906 801,941 773,977 741,997 701,1027"],
  [0.6, 1, "72,959 113,874 199,828 309,796 377,782 331,811 291,831 266,859 246,881 239,904 205,890 160,902 111,927"],
];

const { data, info } = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const N = W * H;
const lum = new Uint8Array(N);
const rgb = Buffer.alloc(N * 3);
for (let i = 0; i < N * 3; i++) rgb[i] = Math.round((Math.max(0, data[i] - FLOOR) * 255) / (255 - FLOOR));
for (let i = 0; i < N; i++) lum[i] = Math.max(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]);

const neighbours = (p) => {
  const x = p % W;
  const y = (p / W) | 0;
  const out = [];
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      if ((dx || dy) && x + dx >= 0 && y + dy >= 0 && x + dx < W && y + dy < H) out.push(p + dy * W + dx);
    }
  return out;
};

// 1. Traced blades.
const label = new Int16Array(N).fill(-1);
const pieces = blades.map(([depth, detaches]) => ({ depth, detaches }));
blades.forEach(([, , text], id) => {
  const points = text.split(" ").map((pair) => pair.split(",").map(Number));
  for (let y = 0; y < H; y++) {
    const xs = [];
    points.forEach(([x0, y0], i) => {
      const [x1, y1] = points[(i + 1) % points.length];
      if (y0 > y !== y1 > y) xs.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0));
    });
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      for (let x = Math.ceil(xs[k]); x <= xs[k + 1]; x++) if (label[y * W + x] < 0) label[y * W + x] = id;
    }
  }
});

// 2. Shards floating on their own become independent pieces.
const seen = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  if (seen[i] || label[i] >= 0 || lum[i] <= 14) continue;
  const stack = [i];
  const members = [];
  let touches = false;
  seen[i] = 1;
  while (stack.length) {
    const p = stack.pop();
    members.push(p);
    for (const q of neighbours(p)) {
      if (lum[q] <= 14) continue;
      if (label[q] >= 0) touches = true;
      else if (!seen[q]) {
        seen[q] = 1;
        stack.push(q);
      }
    }
  }
  if (touches || members.length < 90) continue;
  const id = pieces.length;
  // Alternate near and far so the free shards give parallax.
  pieces.push({ depth: (id % 2 ? 1 : -1) * (0.45 + ((id * 37) % 55) / 100), detaches: 1 });
  for (const p of members) label[p] = id;
}

// 3. Every remaining pixel (halos, faint glass) joins its nearest piece.
let frontier = [];
for (let i = 0; i < N; i++) if (label[i] >= 0) frontier.push(i);
while (frontier.length) {
  const next = [];
  for (const p of frontier)
    for (const q of neighbours(p))
      if (label[q] < 0) {
        label[q] = label[p];
        next.push(q);
      }
  frontier = next;
}

// 4. Soft complementary weights: the pieces add up to the original image.
const boxes = pieces.map(() => [W, H, -1, -1]);
for (let i = 0; i < N; i++) {
  if (lum[i] <= 2) continue;
  const box = boxes[label[i]];
  const x = i % W;
  const y = (i / W) | 0;
  box[0] = Math.min(box[0], x);
  box[1] = Math.min(box[1], y);
  box[2] = Math.max(box[2], x);
  box[3] = Math.max(box[3], y);
}
const weight = (x, y, id) => {
  let hits = 0;
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const a = Math.min(W - 1, Math.max(0, x + dx));
      const b = Math.min(H - 1, Math.max(0, y + dy));
      if (label[b * W + a] === id) hits++;
    }
  return hits / 9;
};

const cuts = boxes.flatMap(([x0, y0, x1, y1], id) => {
  if (x1 < 0) return [];
  const x = Math.max(0, x0 - PAD);
  const y = Math.max(0, y0 - PAD);
  return [{ id, x, y, w: Math.min(W, x1 + PAD + 1) - x, h: Math.min(H, y1 + PAD + 1) - y }];
});

// 5. Shelf packing, tallest first.
let cursorX = 0;
let cursorY = 0;
let shelf = 0;
for (const cut of [...cuts].sort((a, b) => b.h - a.h)) {
  if (cursorX + cut.w + 2 > ATLAS_WIDTH) {
    cursorX = 0;
    cursorY += shelf + 2;
    shelf = 0;
  }
  cut.u = cursorX;
  cut.v = cursorY;
  cursorX += cut.w + 2;
  shelf = Math.max(shelf, cut.h);
}
const atlasHeight = 2 ** Math.ceil(Math.log2(cursorY + shelf));
const atlas = Buffer.alloc(ATLAS_WIDTH * atlasHeight * 3);
// Same pieces and places in the light material, where the weight thins the alpha.
const crystal = lightGlass(rgb, W, H);
const lightAtlas = Buffer.alloc(ATLAS_WIDTH * atlasHeight * 4);
for (const { id, x, y, w, h, u, v } of cuts) {
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const share = weight(x + i, y + j, id);
      if (!share) continue;
      const from = ((y + j) * W + x + i) * 3;
      const to = ((v + j) * ATLAS_WIDTH + u + i) * 3;
      for (let c = 0; c < 3; c++) atlas[to + c] = Math.round(rgb[from + c] * share);

      const source = ((y + j) * W + x + i) * 4;
      const target = ((v + j) * ATLAS_WIDTH + u + i) * 4;
      crystal.copy(lightAtlas, target, source, source + 3);
      lightAtlas[target + 3] = Math.round(crystal[source + 3] * share);
    }
}

await mkdir(`${root}public/fragmented-identity`, { recursive: true });
const webp = { quality: 92, smartSubsample: true, effort: 6 };
// sharp drops all metadata unless asked to keep it.
await sharp(atlas, { raw: { width: ATLAS_WIDTH, height: atlasHeight, channels: 3 } })
  .webp(webp)
  .toFile(`${root}public/fragmented-identity/atlas.webp`);
await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).extract(FRAME).webp(webp).toFile(`${root}public/fragmented-identity/poster.webp`);

const clear = { quality: 80, alphaQuality: 80, smartSubsample: true, effort: 6 };
await sharp(lightAtlas, { raw: { width: ATLAS_WIDTH, height: atlasHeight, channels: 4 } })
  .webp(clear)
  .toFile(`${root}public/fragmented-identity/atlas-light.webp`);
await sharp(crystal, { raw: { width: W, height: H, channels: 4 } }).extract(FRAME).webp(clear).toFile(`${root}public/fragmented-identity/poster-light.webp`);

await writeFile(
  `${root}src/scene/glass.json`,
  `${JSON.stringify({
    width: W,
    height: H,
    frame: [FRAME.left, FRAME.top, FRAME.width, FRAME.height],
    atlas: [ATLAS_WIDTH, atlasHeight],
    // x, y, width, height, atlas u, atlas v, depth, detaches
    fragments: cuts.map(({ id, x, y, w, h, u, v }) => [x, y, w, h, u, v, pieces[id].depth, pieces[id].detaches]),
  })}\n`,
);

if (process.argv[2]) {
  const overlay = Buffer.alloc(N * 3);
  for (let i = 0; i < N; i++) {
    const id = label[i] + 1;
    const lit = lum[i] > 8 ? 1 : 0.12;
    overlay[i * 3] = (((id * 97) % 200) + 55) * lit;
    overlay[i * 3 + 1] = (((id * 57) % 200) + 55) * lit;
    overlay[i * 3 + 2] = (((id * 151) % 200) + 55) * lit;
  }
  await sharp(overlay, { raw: { width: W, height: H, channels: 3 } }).png().toFile(process.argv[2]);
}
console.log(`${cuts.length} fragments, atlas ${ATLAS_WIDTH}x${atlasHeight}`);
