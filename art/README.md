# Artwork of the profile README

- `header.png`: the opening image, a still of the website's hero (lockup, signal, axis, name and role), 1660 x 682.
- `agent-journal.gif`, `log-service.gif`, `pi-system-monitor.gif`: one looping explanation for each repository, 1200 px wide. Each opens on the complete picture, holds it for 6.4 seconds and then builds it again.
- `<name>.png`: the complete picture of each GIF, for readers who turn animations off.
- `logos/`: the logo of each repository in colour on its dark field, so that it looks the same on dark and light pages. The original is in the `art/` folder of that repository.
- `social-preview.png`: the image that social networks show for this repository, with its VectorCraft original.
- `source/generate.mjs`: the generator. `kit.mjs` holds the shared shapes and type, and each other `.mjs` file is one scene.
- `source/<name>.vectorcraft`: the editable VectorCraft document of each final picture, with live type.

To rebuild, install `vectorcraft-cli` and the fonts Geist Mono and Manrope, run `npm install sharp` in any folder, then:

```sh
node art/source/generate.mjs --sharp <that folder> [header] [agent-journal] [log-service] [pi-system-monitor]
```

VectorCraft renders every frame and Sharp only encodes the GIF. The labels are at least 36 units high on the 1200-unit drawings, which is 12 px when an image is shown 400 px wide.
