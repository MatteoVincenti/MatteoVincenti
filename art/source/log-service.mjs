// LogService: the application calls the service, a strategy decides when the message leaves, a provider decides where it goes.
import { paper, plate, edge, muted, cyan, lime, ink, pink, n, draw, ease, clamp, group, line, wire, rect, disk, slab, trace, part, spot, arrow, label, code, dots, heading } from "./kit.mjs";

export const width = 1200, height = 780, seconds = 6;

const rows = [262, 450, 638], S = 600, P = 1000, T1 = 400, T2 = 800;
const when = ["now", "after a timeout", "on page hide"], where = ["console", "page element", "POST /logs"];
const glyph = [
  c => line("M9 -33L-19 6H2L-9 33L20 -8H-2Z", c, 3, c),
  c => line("M0 -20V2L15 11", c, 7),
  c => line("M-34 0Q0 -33 34 0Q0 33 -34 0Z", c, 5) + disk(0, 0, 9, c),
];
const strategy = (i, chosen, alpha = 1) => group((chosen ? "Chosen-strategy-" : "Strategy-") + i,
  slab(0, 44, 96, 38, 15, chosen ? lime : edge, chosen ? "#35491f" : plate, 11) +
  disk(0, 0, 47, chosen ? lime : paper, chosen ? lime : cyan, 5) + glyph[i](chosen ? paper : cyan), S, rows[i], alpha, .75);
const inside = [
  line("M28 42L58 68L28 94M76 98H118", ink, 10),
  line("M0 34H196", cyan, 3) + draw(3, i => disk(22 + i * 17, 17, 4.5, cyan)) + line("M26 62H104", edge, 8) + rect(26, 82, 144, 30, edge, 4, paper),
  line("M62 28Q42 28 42 46V56Q42 66 28 66Q42 66 42 76V86Q42 104 62 104M134 28Q154 28 154 46V56Q154 66 168 66Q154 66 154 76V86Q154 104 134 104", ink, 9) +
    draw(3, i => disk(78 + i * 20, 66, 5.5, muted)),
];
const provider = i => group("Provider-" + i, rect(0, 0, 196, 132, cyan, 5, plate) + inside[i], P - 74, rows[i] - 50, 1, .75);
const entry = group("Message", line("M0 0H150L196 46V236H0Z", cyan, 5, plate) + line("M150 0V46H196", cyan, 5, paper) +
  line("M34 62H92", pink, 10) + line("M34 102H160M34 136H132M34 170H150M34 204H104", edge, 8), 129, 377, 1, .62);
const dashed = points => wire(points, edge, 3, "none", 1, "7 11");

export const under = dots(width, height, 220) + heading("LogService", width) +
  code("service.error()", 40, 170, 36) +
  label(["Strategy: ", ["when", cyan]], S, 170, 38, { anchor: "middle" }) + label(["Provider: ", ["where", cyan]], P, 170, 38, { anchor: "middle" }) +
  group("Choices", dashed([[251, 450], [T1, 450]]) + dashed([[T1, rows[0]], [T1, rows[2]]]) + dashed([[T2, rows[0]], [T2, rows[2]]]) +
    draw(3, i => dashed([[T1, rows[i]], [S - 35, rows[i]]]) + dashed([[S + 35, rows[i]], [T2, rows[i]]]) + dashed([[T2, rows[i]], [P - 74, rows[i]]]))) +
  entry + draw(3, i => strategy(i, false) + provider(i) +
    label(when[i], S, rows[i] + 104, 38, { anchor: "middle" }) +
    (i < 2 ? label(where[i], P, rows[i] + 104, 38, { anchor: "middle" }) : code(where[i], P, rows[i] + 104, 36, { anchor: "middle" })));
export const over = "";

// The route of a message for a chosen strategy and provider: up to the strategy, then on to the provider.
const before = s => [[251, 450], [T1, 450], [T1, rows[s]], [S - 35, rows[s]]];
const after = (s, p) => [[S + 35, rows[s]], [T2, rows[s]], [T2, rows[p]], [P - 80, rows[p]]];
const through = (s, p) => [...before(s), ...after(s, p)];
const bar = (name, [x, y], alpha = 1) => group(name, line("M-19 0H19", pink, 12), x, y, alpha);
const chosen = (s, p, alpha) => group(`Chosen-${s}-${p}`, wire(before(s), lime, 6) + wire(after(s, p), lime, 6) + arrow(P - 79, rows[p], 0, lime, 6, 12) +
  rect(P - 74, rows[p] - 50, 147, 99, lime, 4, "none"), 0, 0, alpha) + strategy(s, true, alpha);

export function moving(s) {
  const swap = ease(s, 1.7, 2.3);
  // First setting: "now" and the console. One message goes straight through.
  const first = clamp((s - .4) / 1), shown = ease(s, 1.3, 1.5) * (1 - swap);
  // Second setting: three messages wait for the timeout, which starts again at each arrival, and leave together.
  const route = through(1, 2), total = 859, slot = [294, 244, 194], leave = 4.6;
  const arrivals = [0, 1, 2].map(i => 2.5 + .35 * i + .6), last = arrivals.filter(a => s >= a).at(-1);
  const timer = last === undefined || s >= leave ? 0 : clamp((s - last) / (leave - arrivals[2]));
  const waiting = [0, 1, 2].map(i => {
    const start = arrivals[i] - .6, reached = slot[i] * ease(s, start, arrivals[i]) + (s > leave ? (s - leave) * 640 : 0);
    return { reached, alpha: s < start ? 0 : reached >= total ? 0 : 1, delivered: s >= seconds ? 1 : ease(reached, total - 20, total + 40) };
  });
  const ring = timer > 0 ? line(`M0 -46A46 46 0 ${timer > .5 ? 1 : 0} 1 ${n(46 * Math.sin(timer * 2 * Math.PI))} ${n(-46 * Math.cos(timer * 2 * Math.PI))}`, lime, 5) : "";
  return chosen(0, 0, 1 - swap) + chosen(1, 2, swap) +
    group("Timer", ring, S, rows[1]) +
    group("Console-line", line("M76 62H150", pink, 10), P - 74, rows[0] - 50, shown, .75) +
    bar("First-message", spot(through(0, 0), first), first > 0 && first < 1 ? 1 : 0) +
    draw(3, i => bar("Waiting-" + i, spot(route, waiting[i].reached / total), waiting[i].alpha) +
      group("Delivered-" + i, disk(78 + (2 - i) * 20, 66, 6.5, pink), P - 74, rows[2] - 50, waiting[i].delivered, .75));
}
