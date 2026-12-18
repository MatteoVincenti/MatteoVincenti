#!/usr/bin/env node
// Builds the images of the profile README: the header and one looping explanation for each repository.
//
//   node art/source/generate.mjs --sharp DIR [header] [agent-journal] [log-service] [pi-system-monitor]
//
// DIR is a folder where `npm install sharp` was run (or set SHARP=DIR). With no name, everything is built.
// --width N sets the pixel width of the GIFs and their stills (default: the 1200 units of the drawing).
// --frames DIR also keeps the PNG of every distinct frame there, for a review.
// Needs vectorcraft-cli on the path, with the fonts Geist Mono and Manrope installed: every frame is rendered
// by VectorCraft, and Sharp only encodes. Writes ../<name>.gif, ../<name>.png and ./<name>.vectorcraft.
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { group, sheet } from "./kit.mjs";

const HOLD = 6400, STEP = 80, RESET = 3, START = 640;
const source = dirname(fileURLToPath(import.meta.url)), art = resolve(source, "..");
const pictures = ["header"], stories = ["agent-journal", "log-service", "pi-system-monitor"];

const args = process.argv.slice(2), option = name => { const i = args.indexOf(name); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const sharpAt = option("--sharp") ?? process.env.SHARP, pixels = Number(option("--width")) || 0, keep = option("--frames");
const names = args.length ? args : [...pictures, ...stories];
const unknown = names.filter(name => ![...pictures, ...stories].includes(name));
if (unknown.length) throw Error("Unknown image: " + unknown.join(", "));
const sharp = await loadSharp(sharpAt);

async function loadSharp(where) {
  if (!where) try { return (await import("sharp")).default; } catch { throw Error("Sharp was not found: pass --sharp DIR or set SHARP=DIR."); }
  const from = createRequire(join(resolve(where), "index.js"));
  try { return from("sharp"); } catch { return from(resolve(where)); }
}
const run = promisify(execFile);
async function vectorcraft(...parameters) {
  const { stdout } = await run("vectorcraft-cli", ["--safe-mode", ...parameters], { maxBuffer: 1 << 28 });
  const result = JSON.parse(stdout), warnings = [...(result.importWarnings ?? []), ...(result.warnings ?? [])];
  if (warnings.length) throw Error(parameters[1] + ": " + JSON.stringify(warnings));
  return result;
}
// The editable master keeps its type as type, set in the fonts of the website.
async function master(name, svg, work, compress = false) {
  const file = join(source, name + ".vectorcraft");
  await writeFile(join(work, name + ".svg"), svg);
  await vectorcraft("convert", join(work, name + ".svg"), file, ...(compress ? ["--compress"] : []));
  const info = await vectorcraft("info", file);
  for (const font of info.fonts) if (font.status !== "exact") throw Error(`${name}: the font ${font.family} ${font.style} is ${font.status}`);
  if (!info.kinds.Type) throw Error(name + ": the type did not stay editable");
  return file;
}
const png = image => image.removeAlpha().png({ compressionLevel: 9, palette: true, quality: 100, effort: 10 });

async function picture(name, work) {
  const { width, picture } = await import(`./${name}.mjs`);
  const file = await master(name, picture(), work, true), full = join(work, name + ".png");
  await vectorcraft("convert", file, full, "--width", String(width));
  const out = await png(sharp(full)).toFile(join(art, name + ".png"));
  console.log({ file: name + ".png", width: out.width, height: out.height, bytes: out.size });
}

async function story(name, work) {
  const scene = await import(`./${name}.mjs`);
  const W = pixels || scene.width, H = Math.round(W * scene.height / scene.width);
  const page = moving => sheet(scene.width, scene.height, scene.under + moving + scene.over);
  const at = s => page(group("Moving", scene.moving(s)));
  // The loop opens on the complete picture, lets go of it, and builds it again.
  const end = at(scene.seconds), steps = Math.round(scene.seconds * 1000 / STEP);
  const frames = [[end, HOLD]];
  for (let i = 1; i <= RESET; i++) frames.push([page(group("Leaving", scene.moving(scene.seconds), 0, 0, 1 - i / (RESET + 1)) +
    group("Arriving", scene.moving(0), 0, 0, i / (RESET + 1))), STEP]);
  frames.push([at(0), START]);
  for (let i = 1; i < steps; i++) frames.push([at(i * STEP / 1000), STEP]);
  frames.push([end, STEP]);

  const file = await master(name, end, work), full = join(work, name + ".png");
  await vectorcraft("convert", file, full, "--width", String(W));
  const still = await png(sharp(full)).toFile(join(art, name + ".png"));
  const raw = async input => {
    const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    if (info.width !== W || info.height !== H) throw Error(`${name}: a frame is ${info.width} x ${info.height}`);
    return data;
  };
  // Render each distinct frame once, a few at a time.
  const distinct = [...new Set(frames.map(([svg]) => svg))], rendered = new Map([[end, await raw(full)]]);
  const queue = distinct.filter(svg => svg !== end).map((svg, i) => [svg, join(work, `${name}-${String(i).padStart(3, "0")}`)]);
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let job; (job = queue.shift());) {
      const [svg, base] = job;
      await writeFile(base + ".svg", svg);
      await vectorcraft("convert", base + ".svg", base + ".png", "--width", String(W));
      rendered.set(svg, await raw(base + ".png"));
      if (keep) await sharp(base + ".png").toFile(join(resolve(keep), base.split("/").pop() + ".png"));
    }
  }));
  const stride = W * H * 3, strip = Buffer.alloc(frames.length * stride), delay = frames.map(([, ms]) => ms);
  frames.forEach(([svg], i) => rendered.get(svg).copy(strip, i * stride));
  const target = join(art, name + ".gif");
  const out = await sharp(strip, { raw: { width: W, height: frames.length * H, channels: 3, pageHeight: H } })
    .gif({ loop: 0, delay, dither: 0, colours: 160, effort: 10, interFrameMaxError: 0 }).toFile(target);

  // Sharp joins identical frames, so check the playback of the written file and not the frame count.
  const meta = await sharp(target, { animated: true }).metadata(), sum = list => list.reduce((a, b) => a + b, 0);
  if (meta.width !== W || meta.pageHeight !== H || meta.loop !== 0 || meta.delay[0] < 6000 || sum(meta.delay) !== sum(delay))
    throw Error(name + ": unexpected playback " + JSON.stringify({ loop: meta.loop, delay: meta.delay }));
  const first = await sharp(target, { page: 0 }).removeAlpha().raw().toBuffer(), poster = rendered.get(end);
  let difference = 0;
  for (let i = 0; i < first.length; i++) difference += Math.abs(first[i] - poster[i]);
  if (difference / first.length > 2) throw Error(name + ": the first frame is not the still");
  console.log({ file: name + ".gif", width: W, height: H, frames: meta.pages, ms: sum(meta.delay), holdMs: meta.delay[0], bytes: out.size, stillBytes: still.size });
}

const work = await mkdtemp(join(tmpdir(), "profile-art-"));
try {
  if (keep) await mkdir(resolve(keep), { recursive: true });
  for (const name of names) await (pictures.includes(name) ? picture : story)(name, work);
} finally {
  await rm(work, { recursive: true, force: true });
}
