// Shared drawing vocabulary: the dark dotted field, fine isometric linework, hatching and type of the website.
export const paper = "#0b0d15", night = "#08090c", plate = "#16223a", edge = "#7883ab", muted = "#4c5576",
  cyan = "#9be0f2", lime = "#ccfc5c", ink = "#f1f4f0", soft = "#b1bab9", green = "#263523", pink = "#fd95ca";
export const MONO = "Geist Mono", TEXT = "Manrope";

export const n = value => Math.round(value * 100) / 100;
export const draw = (count, f) => Array.from({ length: count }, (_, i) => f(i)).join("");
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
// Smooth progress of x between a and b.
export const ease = (x, a = 0, b = 1) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;

export const group = (name, art, x = 0, y = 0, alpha = 1, scale = 1) =>
  `<g id="${name}" transform="translate(${n(x)} ${n(y)}) scale(${scale})" opacity="${n(alpha)}">${art}</g>\n`;
export const line = (d, color = cyan, w = 4, fill = "none", alpha = 1, dash = "") =>
  `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}" opacity="${n(alpha)}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
export const path = points => "M" + points.map(p => p.map(n).join(" ")).join("L");
export const wire = (points, ...style) => line(path(points), ...style);
export const shape = (points, ...style) => line(path(points) + "Z", ...style);
export const rect = (x, y, w, h, color = cyan, width = 4, fill = paper, alpha = 1) =>
  line(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, color, width, fill, alpha);
export const disk = (x, y, r, color = cyan, stroke = "none", w = 4, alpha = 1) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${color}" stroke="${stroke}" stroke-width="${w}" opacity="${n(alpha)}"/>`;
export const oval = (x, y, rx, ry, color = cyan, w = 4, fill = "none") =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${color}" stroke-width="${w}"/>`;

// Parallel hatching clipped to a convex polygon, drawn as plain paths.
export function hatch(poly, color = cyan, gap = 12, opacity = .35, slope = .55) {
  const coord = ([x, y]) => x + slope * y, limits = poly.map(coord);
  let stripes = "";
  for (let a = Math.min(...limits) + gap; a < Math.max(...limits); a += gap) {
    const hits = [];
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], b = coord(p), c = coord(q);
      if (a < Math.min(b, c) || a >= Math.max(b, c)) return;
      const t = (a - b) / (c - b);
      hits.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    });
    if (hits.length === 2) stripes += path(hits);
  }
  return stripes && line(stripes, color, 2, "none", opacity);
}
// An isometric plane: centre, horizontal and vertical radii, thickness.
export function slab(x, y, a, b, depth = 14, color = edge, fill = plate, spacing = 12) {
  const top = [[x - a, y], [x, y - b], [x + a, y], [x, y + b]];
  const front = [[x - a, y], [x, y + b], [x + a, y], [x + a, y + depth], [x, y + b + depth], [x - a, y + depth]];
  return shape(front, color, 3, paper) + line(`M${x} ${n(y + b)}v${depth}`, color, 3) +
    shape(top, color, 4, fill) + (spacing ? hatch(top, color, spacing, .26) : "");
}

// The part of a polyline between two fractions of its length.
export function part(points, from, to) {
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0), a = clamp(from) * total, b = clamp(to) * total, out = [];
  let walked = 0;
  const at = (i, d) => points[i].map((v, j) => v + (points[i + 1][j] - v) * (lengths[i] ? d / lengths[i] : 0));
  lengths.forEach((length, i) => {
    const start = walked, end = walked + length;
    if (a >= start && a <= end && !out.length) out.push(at(i, a - start));
    if (out.length && end > a && end < b) out.push(points[i + 1]);
    if (b >= start && b <= end && out.length && b > a) out.push(at(i, b - start));
    walked = end;
  });
  return out.length ? out : [points[0]];
}
export const spot = (points, t) => part(points, t, t)[0];
// A line that grows along its route, with a round head while it moves.
export function trace(points, t, color = lime, w = 6) {
  if (t <= 0) return "";
  const seen = part(points, 0, t);
  return wire(seen, color, w) + (t < 1 ? disk(...seen.at(-1), w * 1.3, color) : "");
}
// A short stroke that travels along a route and leaves nothing behind.
export const pulse = (points, t, color = lime, w = 6, size = .28) =>
  t <= 0 || t >= 1 ? "" : wire(part(points, t * (1 + size) - size, t * (1 + size)), color, w);
// An open arrowhead whose tip is at x, y; the angle is in degrees, 0 pointing right.
export const arrow = (x, y, angle = 0, color = edge, w = 4, size = 11) =>
  `<path d="M${-size} ${-size}L0 0L${-size} ${size}" transform="translate(${n(x)} ${n(y)}) rotate(${angle})" stroke="${color}" stroke-width="${w}" fill="none"/>`;

const escape = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
// Editable type. A part is a string or [string, fill, weight].
export function label(parts, x, y, size, { fill = ink, weight = 700, font = TEXT, anchor = "start", alpha = 1, track = 0 } = {}) {
  const body = [].concat(parts).map(p => Array.isArray(p)
    ? `<tspan fill="${p[1] ?? fill}" font-weight="${p[2] ?? weight}">${escape(p[0])}</tspan>` : escape(p)).join("");
  return `<text x="${n(x)}" y="${n(y)}" font-family="${font}" font-weight="${weight}" font-size="${size}"${track ? ` letter-spacing="${n(track * size)}"` : ""} text-anchor="${anchor}" fill="${fill}" opacity="${n(alpha)}">${body}</text>\n`;
}
export const code = (parts, x, y, size, options = {}) => label(parts, x, y, size, { font: MONO, weight: 500, ...options });

export const dots = (width, height, top = 20) => group("Dot-grid", `<rect width="${width}" height="${height}" fill="${paper}"/>` +
  draw(Math.floor((height - top) / 40) + 1, j => line(draw(Math.floor((width - 40) / 40), i => `M${40 + 40 * i} ${top + 40 * j}h.1`), "#40486d", 3.4, "none", .8)));
// The name of the repository and the registration line that closes the row.
export function heading(name, width) {
  const from = 40 + name.length * 25.2 + 28, to = width - 40;
  return group("Heading", code(name, 40, 74, 42) +
    line(`M${from} 60H${to - 7}` + draw(3, i => `M${to - 34 - i * 12} 54v12`), edge, 2.4, "none", .85) + disk(to, 60, 6, paper, edge, 3));
}
export const sheet = (width, height, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" stroke-linejoin="round" stroke-linecap="round">\n${body}</svg>\n`;
