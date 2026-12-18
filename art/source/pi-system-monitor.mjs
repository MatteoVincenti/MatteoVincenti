// Pi System Monitor: where metrics and logs start, which store each reaches, and that Grafana reads all three.
// The routes follow docker-compose.yaml and the files in configs/ of the repository.
import { paper, plate, edge, muted, cyan, lime, ink, soft, n, draw, ease, clamp, group, line, wire, shape, rect, disk, oval, hatch, slab, trace, pulse, arrow, label, dots, heading } from "./kit.mjs";

export const width = 1200, height = 880, seconds = 5.8;

// The board, on its own isometric axes.
function board() {
  const P = (u, v, z = 0) => [330 * u - 218 * v, 136 * u + 94 * v - z];
  const box = (name, u, v, w, h, z, color, top, face) => {
    const A = P(u, v, z), B = P(u + w, v, z), C = P(u + w, v + h, z), D = P(u, v + h, z);
    return group(name, shape([D, C, P(u + w, v + h), P(u, v + h)], color, 2.4, face) +
      shape([B, C, P(u + w, v + h), P(u + w, v)], color, 2.4, "#182338") + shape([A, B, C, D], color, 3, top));
  };
  const top = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
  return shape(top.map(([x, y]) => [x, y + 16]), cyan, 3, "#122337") + shape(top, cyan, 4, "#12353b") +
    [[.06, .09], [.06, .91], [.76, .91], [.76, .09]].map(([u, v]) => oval(...P(u, v), 11, 5.5, cyan, 3, paper)).join("") +
    draw(5, i => wire([P(.12 + i * .031, .43), P(.12 + i * .031, .63), P(.23 + i * .031, .77), P(.53 + i * .031, .77)], "#569591", 2.5)) +
    box("Header", .13, .04, .53, .12, 9, edge, "#132036", "#182c42") +
    draw(2, j => draw(16, i => { const [x, y] = P(.16 + i * .031, .075 + j * .05, 8); return line(`M${n(x)} ${n(y)}v-13`, cyan, 3); })) +
    box("Processor", .3, .32, .3, .4, 20, cyan, "#18263a", "#21394d") +
    hatch([P(.34, .36, 20), P(.56, .36, 20), P(.56, .68, 20), P(.34, .68, 20)], cyan, 8, .42) +
    box("Network", .84, .07, .2, .24, 34, cyan, "#426077", "#21364b") +
    box("Usb-one", .84, .38, .2, .24, 45, cyan, "#426077", "#21364b") +
    box("Usb-two", .84, .69, .2, .24, 45, cyan, "#426077", "#21364b") +
    box("Power", .16, .89, .11, .15, 16, edge, "#526380", "#121523") +
    box("Display", .38, .89, .11, .15, 16, edge, "#526380", "#121523");
}
const store = (name, x) => group(name, draw(2, i => {
  const b = 50 - i * 50;
  return line(`M-84 ${b}v38C-84 ${b + 76} 84 ${b + 76} 84 ${b + 38}v-38Z`, cyan, 4, plate) +
    line(draw(20, j => { const u = -76 + j * 8; return `M${u} ${n(b + 28 * Math.sqrt(1 - (u / 84) ** 2))}v37`; }), edge, 2, "none", .55) +
    oval(0, b, 84, 28, cyan, 4, "#192942") + disk(52, b + 41, 4.5, cyan) + disk(66, b + 37, 3.5, cyan);
}) + oval(0, 0, 50, 16, edge, 2.4) + oval(0, 0, 22, 7, edge, 2.4), x, 420, 1, .62);
const agent = (name, x, glyph) => group(name, slab(0, 44, 96, 38, 15, edge, plate, 11) + disk(0, 0, 47, paper, cyan, 5) + glyph, x, 694, 1, .75);
// One cube for each of the four containers that send their output through Docker's Loki driver.
const cube = (x, y, r = 26, h = 22) => shape([[x - r, y], [x, y + r / 2], [x, y + r / 2 + h], [x - r, y + h]], cyan, 3, "#182338") +
  shape([[x + r, y], [x, y + r / 2], [x, y + r / 2 + h], [x + r, y + h]], cyan, 3, "#21364b") +
  shape([[x - r, y], [x, y - r / 2], [x + r, y], [x, y + r / 2]], cyan, 3, plate);
const containers = group("Containers", cube(0, -17) + cube(-30, -2) + cube(30, -2) + cube(0, 13), 830, 685);
const dashboard = group("Grafana",
  rect(0, 0, 500, 246, cyan, 5, plate) + line("M0 40H500", cyan, 3) + draw(3, i => disk(24 + i * 18, 20, 4.5, cyan)) + line("M92 20H214", edge, 7) +
  rect(22, 60, 296, 166, edge, 3, paper) + line("M42 100H298M42 143H298M42 186H298", muted, 2) +
  rect(336, 60, 142, 76, edge, 3, paper) + line("M369 121A39 39 0 0 1 445 121", edge, 8) + line("M369 121A39 39 0 0 1 420 85", cyan, 8) +
  rect(336, 150, 142, 76, edge, 3, paper) + draw(5, i => line(`M${358 + i * 25} 212v-${[18, 34, 26, 44, 30][i]}`, cyan, 11)), 405, 140, 1, .62);
const chart = [[42, 176], [78, 160], [112, 168], [150, 126], [186, 138], [222, 92], [258, 110], [298, 84]];

const stores = [240, 560, 950], names = ["InfluxDB", "Prometheus", "Loki"];
const measured = [[296, 694], [371, 694]];                                  // the board to Telegraf
const written = [[420, 655], [420, 604], [240, 604], [240, 504]];           // Telegraf writes to InfluxDB
const scraped = [[420, 655], [420, 604], [560, 604], [560, 504]];           // Prometheus scrapes Telegraf
const driven = [[830, 648], [830, 604], [950, 604], [950, 504]];            // the containers' output to Loki
const pushed = [[1070, 655], [1070, 604], [950, 604], [950, 504]];          // Alloy pushes log files to Loki
const read = [[[240, 398], [240, 346], [500, 346], [500, 302]], [[560, 398], [560, 302]], [[950, 398], [950, 346], [620, 346], [620, 302]]];
const sources = [[165, "Raspberry Pi", "metrics"], [420, "Telegraf", "every 5 s"], [830, "Containers", "logs"], [1070, "Alloy", "log files"]];

export const under = dots(width, height, 140) + heading("Pi System Monitor", width) +
  group("Routes", [measured, written, scraped, driven, pushed].map(route => wire(route, edge, 4)).join("") +
    arrow(375, 694, 0, edge) + stores.map(x => arrow(x, 498, -90, edge)).join("") + read.map(route => wire(route, edge, 4)).join("")) +
  group("Board", board(), 140.4, 637.4, 1, .44) +
  agent("Telegraf", 420, line("M-27 0H-13L-5 -19L6 19L13 0H27", cyan, 6)) + containers +
  agent("Alloy", 1070, line("M-20 -13H20M-20 0H6M-20 13H13", cyan, 6)) +
  stores.map((x, i) => store(names[i], x) + label(names[i], x + 70, 462, 38)).join("") +
  dashboard + label("Grafana", 745, 230, 38) +
  label("writes to", 224, 566, 36, { anchor: "end", fill: soft, weight: 600 }) + label("scraped by", 576, 566, 36, { fill: soft, weight: 600 }) +
  sources.map(([x, name, what]) => label(name, x, 802, 38, { anchor: "middle" }) + label(what, x, 846, 36, { anchor: "middle", fill: soft, weight: 600 })).join("");
export const over = "";

export function moving(s) {
  const ask = clamp((s - 1.8) / .5), shown = ease(s, 4, 4.9), plotted = ease(s, 4.7, 5.5);
  return pulse(measured, clamp((s - .3) / .7)) + pulse(written, clamp((s - 1) / .8)) +
    pulse([...scraped].reverse(), ask, cyan, 4) + pulse(scraped, clamp((s - 2.3) / .8)) +
    pulse(driven, clamp((s - 3.1) / .9)) + pulse(pushed, clamp((s - 3.1) / .9)) +
    read.map(route => trace(route, shown)).join("") + (shown >= 1 ? [500, 560, 620].map(x => arrow(x, 298, -90, lime, 6, 10)).join("") : "") +
    group("Chart", line("M42 176L78 160L112 168L150 126L186 138L222 92L258 110L298 84", muted, 5) + trace(chart, plotted, lime, 7), 405, 140, 1, .62);
}
