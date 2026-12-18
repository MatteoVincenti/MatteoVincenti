// Agent Journal: a brief becomes a note, notes become a draft rule, and the approved rule reaches the next session.
import { paper, plate, edge, cyan, lime, ink, soft, green, draw, ease, group, line, wire, rect, disk, trace, spot, arrow, label, code, dots, heading } from "./kit.mjs";

export const width = 1200, height = 720, seconds = 5.6;

const steps = [["Session", "adds a brief"], ["Keeper", "files a note"], ["Curator", "drafts a rule"], ["You", "approve the rule"], ["Next session", "finds it"]];
const row = i => 236 + i * 92;
// The open journal: notes on the left page, rules on the right one. Its own coordinates start at the top of the spine.
const X = 878, Y = 190, S = .78, on = ([x, y]) => [X + x * S, Y + y * S];
const journal = group("Journal",
  draw(4, i => rect(303, 31 + i * 81, 67, 58, edge, 4, plate)) +
  line("M-324 10Q-150 -49 0 25Q150 -49 324 10V364Q127 336 0 391Q-164 334 -324 364Z", edge, 5, plate) +
  line("M-302 -5Q-133 -50 0 14Q133 -50 302 -5V343Q151 302 0 370Q-148 304 -302 343Z", cyan, 5, paper) +
  line("M0 14V370", edge, 7) + draw(5, i => line(`M-23 ${54 + 66 * i}q23 -13 46 0`, cyan, 7)) +
  draw(4, i => disk(-246, 66 + i * 50, 8, cyan) + line(`M-210 ${66 + i * 50}h${[106, 142, 85, 124][i]}`, edge, 8)) +
  line("M67 70H226M67 125H248M67 166H187", cyan, 9), X, Y, 1, S);
const terminal = (name, x, command) => group(name,
  rect(0, 0, 262, 106, cyan, 4, plate) + line("M22 33L42 53L22 73", ink, 6) + code(command, 62, 66, 36), x, 566);
const bars = (fill, stroke) => draw(5, i => rect(27 * i, 0, 14, [35, 17, 35, 26, 17][i], stroke, 3, fill));

export const under = dots(width, height, 140) + heading("Agent Journal", width) +
  group("Steps", draw(5, i => label([steps[i][0] + " ", [steps[i][1], soft, 600]], 112, row(i), 38))) +
  journal + terminal("Session", 610, "add") + terminal("Next-session", 908, "find");
export const over = "";

const sent = [[741, 566], [741, 482]];                                  // the brief goes up to the notes
const gathered = [[-62, 66], [-50, 66], [-50, 285], [96, 285]].map(on); // the notes go to the page of rules
const found = [on([198, 312]), [on([198, 312])[0], 566]];                // the rule goes down to the next session

export function moving(s) {
  const up = ease(s, .3, 1.1), note = ease(s, 1.2, 2), gather = ease(s, 2.1, 3), draft = ease(s, 2.8, 3.2),
    approved = ease(s, 3.4, 4), find = ease(s, 4.2, 5.2), told = ease(s, 5, 5.4);
  const active = [s >= .2 && s < 1.2, s >= 1.2 && s < 2.1, s >= 2.1 && s < 3.3, s >= 3.3 && s < 4.2, s >= 4.2];
  const brief = group("Brief", rect(-22, -17, 44, 34, ink, 3, plate) + line("M-12 -6H12M-12 6H5", ink, 4), ...spot(sent, up), up > 0 && up < 1 ? 1 : 0);
  return group("Numbers", draw(5, i => code("0" + (i + 1), 40, row(i), 38, { fill: active[i] ? lime : cyan }))) +
    wire(sent, edge, 4) + arrow(741, 476, -90, edge) + (up < 1 ? trace(sent, up) : "") + brief +
    group("New-note", disk(-246, 266, 8, ink, "none", 0, note) + (note > 0 ? line(`M-210 266h${96 * note}`, ink, 8) : ""), X, Y, 1, S) +
    wire(gathered, cyan, 4) + arrow(...on([100, 285]), 0, cyan) + (gather < 1 ? trace(gathered, gather) : "") +
    group("Draft-rule", rect(108, 222, 180, 90, cyan, 4, paper, 1 - approved).replace("/>", ' stroke-dasharray="9 11"/>') +
      group("Draft-marks", bars("none", cyan), 137, 249, 1 - approved), X, Y, draft, S) +
    trace(found, find) +
    group("Approved-rule", rect(108, 222, 180, 90, lime, 5, green) + group("Rule-marks", bars(lime, lime), 137, 249) +
      disk(288, 222, 23, lime) + line("M277 222L285 231L300 213", paper, 7), X, Y, approved, S) +
    group("Rule-found", bars(lime, lime), 1080, 606, told, .62);
}
