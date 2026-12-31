# Artwork in the profile README

The profile uses three stills from the website redesign. Their editable VectorCraft sources live in the website design kit.

| File | Source in the design kit |
| --- | --- |
| [path.png](path.png) | `pages/profile/path.vectorcraft` |
| [catalogue.png](catalogue.png) | `shared/mcp/access.vectorcraft` |
| [journal.png](journal.png) | `pages/home/projects-journal-en.vectorcraft` |

The [Lucide and Feather licence notices](lucide-license.txt) cover the icon paths in the illustrations.

## Earlier profile artwork

The following sources and exports belong to the previous design. The generator below rebuilds those files only.

- `header.png`: the former opening image, a still of the old website’s hero (lockup, signal, axis, name and role), 1660 x 682.
- `agent-journal.gif`, `log-service.gif`, `pi-system-monitor.gif`: one looping explanation for each repository, 1200 px wide. Each opens on the complete picture, holds it for 6.4 seconds and then builds it again.
- `<name>.png`: the complete picture of each GIF, for readers who turn animations off.
- `logos/`: the logo of each repository, for dark and light pages. The original is in the `art/` folder of that repository.
- `social-preview.png`: the image that social networks show for this repository, with its VectorCraft original.
- `source/generate.mjs`: the generator. `kit.mjs` holds the shared shapes and type, and each other `.mjs` file is one scene.
- `source/<name>.vectorcraft`: the editable VectorCraft document of each final picture, with live type.

To rebuild, install `vectorcraft-cli` and the fonts Geist Mono and Manrope, run `npm install sharp` in any folder, then:

```sh
node art/source/generate.mjs --sharp <that folder> [header] [agent-journal] [log-service] [pi-system-monitor]
```

VectorCraft renders every frame and Sharp only encodes the GIF. The labels are at least 36 units high on the 1200-unit drawings, which is 12 px when an image is shown 400 px wide.
