// The opening image: the hero of matteovincenti.com (lockup, signal, graduated axis, name and role) in one wide still.
import { night, lime, ink, soft, n, draw, group, line, code, sheet } from "./kit.mjs";

export const width = 1660, height = 682;
const zone = { top: 84, height: 320 }, axis = 412, margin = 60;

// The "mv." lockup of the website, as outlines: [path, fill]. The rule between mark and name is drawn below.
const brand = [
  ["M28.8 27L28.8 14.24Q28.8 12.1 27.79 10.91Q26.78 9.72 25 9.72Q23.86 9.72 23.02 10.25Q22.18 10.78 21.71 11.73Q21.24 12.68 21.24 13.92L18.96 12.4Q18.96 10.18 20.01 8.48Q21.06 6.78 22.83 5.83Q24.6 4.88 26.76 4.88Q30.46 4.88 32.35 7.07Q34.24 9.26 34.24 12.8L34.24 27ZM2.76 27L2.76 5.4L7.56 5.4L7.56 12.56L8.24 12.56L8.24 27ZM15.8 27L15.8 14.24Q15.8 12.1 14.79 10.91Q13.78 9.72 12 9.72Q10.3 9.72 9.27 10.89Q8.24 12.06 8.24 13.92L5.96 12.32Q5.96 10.2 7.02 8.52Q8.08 6.84 9.87 5.86Q11.66 4.88 13.88 4.88Q16.42 4.88 18.05 5.96Q19.68 7.04 20.46 8.84Q21.24 10.64 21.24 12.8L21.24 27Z", "#f8f9f7"],
  ["M40.48 27L32.64 5.4L38.08 5.4L43.2 20.36L48.32 5.4L53.76 5.4L45.92 27Z", "#f8f9f7"],
  ["M50.24 27L50.24 21.56L55.68 21.56L55.68 27Z", "#b6e8d3"],
  ["M92.84 11L92.84 2.36L93.81 2.36L97.08 9.24L100.32 2.36L101.31 2.36L101.31 10.99L100.29 10.99L100.29 4.71L97.36 11L96.79 11L93.85 4.71L93.85 11Z", "#f8f9f7"],
  ["M103.83 11L106.72 2.36L108.21 2.36L111.1 11L109.99 11L107.28 2.98L107.62 2.98L104.94 11ZM105.22 8.98L105.22 7.98L109.71 7.98L109.71 8.98Z", "#f8f9f7"],
  ["M115.12 11L115.12 3.37L112.18 3.37L112.18 2.36L119.14 2.36L119.14 3.37L116.19 3.37L116.19 11Z", "#f8f9f7"],
  ["M124.48 11L124.48 3.37L121.54 3.37L121.54 2.36L128.5 2.36L128.5 3.37L125.55 3.37L125.55 11Z", "#f8f9f7"],
  ["M130.9 11L130.9 2.36L136.36 2.36L136.36 3.37L131.97 3.37L131.97 6.08L135.64 6.08L135.64 7.09L131.97 7.09L131.97 9.99L136.36 9.99L136.36 11Z", "#f8f9f7"],
  ["M142.43 11.18Q141.14 11.18 140.24 10.61Q139.34 10.04 138.87 9.03Q138.4 8.01 138.4 6.68Q138.4 5.35 138.87 4.33Q139.34 3.32 140.24 2.75Q141.14 2.18 142.43 2.18Q143.73 2.18 144.63 2.75Q145.53 3.32 145.99 4.33Q146.46 5.35 146.46 6.68Q146.46 8.01 145.99 9.03Q145.53 10.04 144.63 10.61Q143.73 11.18 142.43 11.18ZM142.43 10.16Q143.4 10.17 144.04 9.73Q144.68 9.28 145 8.5Q145.33 7.71 145.33 6.68Q145.33 5.65 145 4.87Q144.68 4.08 144.04 3.64Q143.4 3.21 142.43 3.2Q141.46 3.19 140.82 3.63Q140.19 4.07 139.86 4.86Q139.54 5.65 139.53 6.68Q139.53 7.71 139.85 8.49Q140.17 9.27 140.82 9.71Q141.46 10.15 142.43 10.16Z", "#f8f9f7"],
  ["M94.95 27L92.06 18.36L93.17 18.36L95.68 25.87L98.22 18.36L99.33 18.36L96.44 27Z", "#f8f9f7"],
  ["M101.79 27L101.79 18.36L102.86 18.36L102.86 27Z", "#f8f9f7"],
  ["M106.1 27L106.1 18.36L107.18 18.36L111.69 25.11L111.69 18.36L112.77 18.36L112.77 27L111.69 27L107.18 20.24L107.18 27Z", "#f8f9f7"],
  ["M119.44 27.18Q118.15 27.18 117.25 26.61Q116.35 26.04 115.88 25.03Q115.41 24.01 115.41 22.68Q115.41 21.35 115.88 20.33Q116.35 19.32 117.25 18.75Q118.15 18.18 119.44 18.18Q120.94 18.18 121.91 18.94Q122.88 19.7 123.24 20.99L122.16 21.28Q121.89 20.32 121.21 19.76Q120.53 19.2 119.44 19.2Q118.47 19.2 117.83 19.64Q117.19 20.08 116.86 20.86Q116.54 21.65 116.53 22.68Q116.53 23.71 116.85 24.5Q117.18 25.28 117.82 25.72Q118.47 26.16 119.44 26.16Q120.53 26.16 121.21 25.6Q121.89 25.04 122.16 24.08L123.24 24.37Q122.88 25.66 121.91 26.42Q120.94 27.18 119.44 27.18Z", "#f8f9f7"],
  ["M126 27L126 18.36L131.46 18.36L131.46 19.37L127.07 19.37L127.07 22.08L130.74 22.08L130.74 23.09L127.07 23.09L127.07 25.99L131.46 25.99L131.46 27Z", "#f8f9f7"],
  ["M134.34 27L134.34 18.36L135.42 18.36L139.93 25.11L139.93 18.36L141.01 18.36L141.01 27L139.93 27L135.42 20.24L135.42 27Z", "#f8f9f7"],
  ["M146.35 27L146.35 19.37L143.41 19.37L143.41 18.36L150.37 18.36L150.37 19.37L147.42 19.37L147.42 27Z", "#f8f9f7"],
  ["M152.89 27L152.89 18.36L153.96 18.36L153.96 27Z", "#f8f9f7"],
];
const lockup = group("Lockup", group("Brand", brand.map(([d, fill]) => `<path d="${d}" fill="${fill}"/>`).join("") +
  '<rect x="72" y="0" width="1" height="32" fill="#5b5d60"/>', 52, 30), margin - 50 * 2.6, 36 - 28 * 2.6, 1, 2.6);

// A deterministic sequence, so that every build draws the same particles.
function sequence(seed) { return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296; }
const { sin, cos, PI } = Math, tau = PI * 2;
// The surface of the home page's "People" signal: a point for each position along (u) and across (v) the ribbon.
function ribbon(u, v) {
  const x = (u - .5) * 1.13 + .5, rim = sin(PI * Math.min(1, Math.max(0, x))), phase = tau * (1.56 * x + .11);
  const rise = .44 + .28 * sin(phase + 3.99 * v) * rim + .33 * cos(1.33 * phase - 2 * v) * rim - .108 * sin(2.06 * phase + .68 * v * tau) * rim +
    .22 * (v - .5) - .28 * x + .08 * cos(4 * phase + 1.1 * v) * rim;
  return [x + .108 * cos(phase + v * PI) * rim + .043 * sin(3 * phase + 1.4 * v) * rim, (rise + .23275447) / 1.08015394,
    .37 * sin(phase + 2.6 * v) + .36 * cos(tau * v * .86 + 1.404 * phase) * rim + .35 * (v - .5)];
}
// The same projection as the page, at rest: a narrow field of view, so depth only bends the surface slightly.
function place(u, v, drift = [0, 0, 0]) {
  let [x, y, z] = ribbon(u, v);
  const q = PI * (1.9 * u + v * .63);
  y += sin(8 * u + z * 2.7) * .035 + cos(19 * u + v * 1.7) * .016 + .017 * cos(q * 2) * sin(v * PI) + drift[1];
  x += .006 * sin(q * 2 + z) + drift[0];
  const depth = 1 - ((z + drift[2]) * .48 + .035 * sin(tau * (u - v * .095)) * v) / 5.67128;
  return [width * (.5 + (x - .5) / depth), zone.top + zone.height * (.5 + (y - .5) * .795 / depth), z, x];
}
const stops = ["4725a7", "945afb", "fc57b8", "ff75a4", "d93798", "8a61ff", "5644e9", "9987ff", "eb69ca", "ff9d8f", "ae4adc"]
  .map(hex => hex.match(/../g).map(c => parseInt(c, 16)));
function colour(t, white = 0, gain = 1, lift = 0) {
  const at = Math.min(.9999, Math.max(0, t)) * 10, i = Math.floor(at), f = at - i;
  return "#" + stops[i].map((c, k) => {
    const base = (c + (stops[i + 1][k] - c) * f) * gain + 255 * lift;
    return Math.round(Math.min(255, base + (255 - base) * white)).toString(16).padStart(2, "0");
  }).join("");
}
// Colour follows the horizontal position, so one gradient across the image serves every filament.
const gradient = (id, ...look) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${width}" y2="0">` +
  draw(21, i => `<stop offset="${i / 20}" stop-color="${colour(.9616 * i / 20 + .0092, ...look)}"/>`) + "</linearGradient>";

// No particle may land on the lockup or on the address, where it would read as part of a letter.
const clear = (x, y, r = 3) => y - r < 132 && (x - r < 500 || x + r > 1100);
function signal() {
  const random = sequence(8731), rows = 150, segments = 230;
  let silk = "", bright = "", stray = "";
  for (let row = 0; row < rows + 8; row++) {
    const loose = row < 8, v = loose ? (row % 2 ? 1.06 + row * .009 : -.055 - row * .009) : (row - 8) / (rows - 1);
    const d = "M" + Array.from({ length: segments + 1 }, (_, j) => place(j / segments, v).slice(0, 2).map(n).join(" ")).join("L");
    const light = .48 + .49 * Math.max(0, sin(PI * v)) ** .45 + .11 * sin(v * 37);
    if (loose) stray += `<path d="${d}" stroke-opacity=".3"/>`;
    else if (row === 8 || row === rows + 7 || row % 21 === 14) bright += `<path d="${d}"/>`;
    else silk += `<path d="${d}" stroke-opacity="${n(.2 + .5 * light)}"/>`;
  }
  let cloud = "";
  for (let i = 0; i < 1700; i++) {
    const v = random(), seed = random(), u = random(), angle = random() * tau, far = random() ** 3.4, deep = (random() - .5) * .49;
    const wander = .87 + .28 * sin(seed * 54), spark = (.5 + .5 * sin(seed * 131.41)) ** 5;
    const [x, y, , across] = place(u, v, [cos(angle) * far * .055 * wander, sin(angle) * far * .192 * wander, deep * wander]);
    if (x < -4 || x > width + 4 || clear(x, y)) continue;
    cloud += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(.55 + 1.5 * seed * seed + 1.1 * spark)}" fill="${colour(.82 * across + .16 * u, .2 + .65 * spark)}" opacity="${n(Math.min(1, .21 + .63 * spark + .2 * seed))}"/>`;
  }
  let stars = "";
  for (let i = 0; i < 30; i++) {
    const v = random(), seed = random(), u = random();
    random(); random(); random();
    const [x, y, , across] = place(u, v), r = 5 + 8 * seed, tone = colour(.82 * across + .16 * u, .72);
    if (clear(x, y, r)) continue;
    stars += `<path d="M${n(x - r)} ${n(y)}h${n(2 * r)}M${n(x)} ${n(y - r)}v${n(2 * r)}" stroke="${tone}" stroke-width="1.1" opacity=".7"/><circle cx="${n(x)}" cy="${n(y)}" r="1.9" fill="${tone}"/>`;
  }
  return `<defs>${gradient("silk")}${gradient("bright", .38)}${gradient("stray", 0, .72, .14)}</defs>` +
    `<g id="Filaments" fill="none" stroke="url(#silk)" stroke-width="1.15">${silk}</g>` +
    `<g id="Loose-filaments" fill="none" stroke="url(#stray)" stroke-width="1">${stray}</g>` +
    `<g id="Bright-filaments" fill="none" stroke="url(#bright)" stroke-width="1.5" stroke-opacity=".9">${bright}</g>` +
    `<g id="Particles">${cloud}</g><g id="Sparks" fill="none">${stars}</g>\n`;
}
// 160 divisions, a longer mark every fourth and every twentieth, and the lime pointer on "People".
function scale() {
  const from = margin, span = width - 2 * margin, mark = (rule, length) => draw(161, i => rule(i) ? `M${n(from + span * i / 160)} ${axis}v${length}` : "");
  const at = from + span * .18;
  return group("Axis", line(mark(i => i % 4, 6), "#51545a", 1.7) + line(mark(i => i % 4 === 0 && i % 20, 12), "#81858b", 1.7) + line(mark(i => i % 20 === 0, 22), "#81858b", 1.7) +
    `<path d="M${n(at - 1.5)} ${axis - 3}h3v27h-3ZM${n(at - 9)} ${axis - 3}h18l-9 12Z" fill="${lime}"/>`);
}
const name = 150, role = 54, end = margin - .055 * name + 15 * (.6 - .039) * name;
export const picture = () => sheet(width, height, `<rect width="${width}" height="${height}" fill="${night}"/>\n` + signal() + lockup +
  code("matteovincenti.com", width - margin, 98, 46, { weight: 400, fill: soft, anchor: "end", track: -.025 }) + scale() +
  code("Matteo Vincenti", margin - .055 * name, 568, name, { track: -.039 }) +
  `<rect id="Cursor" x="${n(end + .16 * name)}" y="${n(568 + .015 * name - .735 * name)}" width="${n(.376 * name)}" height="${n(.735 * name)}" fill="${lime}"/>\n` +
  code("Engineering Team Lead", margin, 640, role, { fill: lime, track: -.025 }) +
  code("On Page\u00ae / Turin, Italy", margin + 21 * (.6 - .025) * role + 84, 640, 46, { weight: 400, fill: soft, track: -.025 }));
