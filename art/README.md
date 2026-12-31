# Artwork in the profile README

The [profile](../README.md) uses static SVGs from the website redesign. Each drawing has a separate dark version. The header uses a different composition on screens up to 720 pixels wide.

| Illustration | Light | Dark |
| --- | --- | --- |
| Desktop header | [Header](header.svg) | [Header](header-dark.svg) |
| Mobile header | [Header](header-mobile.svg) | [Header](header-mobile-dark.svg) |
| Agent Journal | [Shared notes](journal.svg) | [Shared notes](journal-dark.svg) |
| LogService | [Log routes](log-service.svg) | [Log routes](log-service-dark.svg) |
| Pi System Monitor | [Device metrics](pi-monitor.svg) | [Device metrics](pi-monitor-dark.svg) |
| Product catalogue | [MCP access](catalogue.svg) | [MCP access](catalogue-dark.svg) |

The headers embed [Manrope](OFL.txt). The [Lucide and Feather licence notices](lucide-license.txt) cover the icon paths in the drawings.

To check a change, open the README in each theme at 390 and 1280 pixels. Look at the project drawings at their actual size and make sure the active route or note still stands out.

## Earlier website illustrations

The previous profile used three stills from the website design kit.

| File | Source in the design kit |
| --- | --- |
| [path.png](path.png) | `pages/profile/path.vectorcraft` |
| [catalogue.png](catalogue.png) | `shared/mcp/access.vectorcraft` |
| [journal.png](journal.png) | `pages/home/projects-journal-en.vectorcraft` |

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
