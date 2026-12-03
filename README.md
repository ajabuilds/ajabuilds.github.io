# ajabuilds.github.io

Personal portfolio of Abdullah Alsaieg — compressible flow, CFD and experimental validation.
Plain HTML/CSS, no build step. Served by GitHub Pages at https://ajabuilds.github.io

## Adding figures
Every figure on the site points to a fixed file path. Until the file exists, a dashed
placeholder box shows the expected path. Upload the image under that exact name
(PNG or JPG, ideally < 400 KB and ~1600 px wide) and it appears automatically.

| Path | What goes there |
|---|---|
| `assets/files/CV.pdf` | Your CV |
| `assets/img/home/preview.png` | Link-preview image (1200×630) |
| **Thesis** | |
| `assets/img/thesis/thumb.png` | Card thumbnail (16:9) |
| `assets/img/thesis/mach-contour.png` | Mach-number field of the jet |
| `assets/img/thesis/nozzle-mesh.png` | Nozzle / lip mesh |
| `assets/img/thesis/nozzle-correction.png` | Centreline Mach: baseline vs corrected nozzle |
| `assets/img/thesis/urans-settling.png` | Centreline monitors during URANS |
| `assets/img/thesis/centreline-validation.png` | Centreline velocity vs LES & experiment |
| `assets/img/thesis/sst-vs-ke.png` | SST vs k–ε centreline |
| `assets/img/thesis/stability-validation.png` | Solver vs Michalke |
| `assets/img/thesis/growth-rates.png` | Growth rates along the jet |
| **Shock tube & tunnel** | |
| `assets/img/shock-tube/thumb.png` | Card thumbnail (16:9) |
| `assets/img/shock-tube/similarity-pressure.png` | P vs x/(a1 t) at three times |
| `assets/img/shock-tube/dbs-vs-pbs.png` | Shock zoom, DBS vs PBS |
| `assets/img/tunnel/pressure-contour.png` | Pressure contour (also video poster) |
| `assets/img/tunnel/propagation.mp4` | Optional animation (H.264, < 5 MB) |
| `assets/img/tunnel/probe-history.png` | Probe pressure histories |
| `assets/img/tunnel/nrbc-comparison.png` | Standard vs non-reflecting outlet |
| **Schlieren** | |
| `assets/img/schlieren/thumb.png` | Card thumbnail (16:9) |
| `assets/img/schlieren/exp-npr4.png` | Experimental schlieren (slider) |
| `assets/img/schlieren/cfd-npr4.png` | Synthetic schlieren, same size/crop (slider) |
| `assets/img/schlieren/setup-photo.png` | Photo of the setup |
| `assets/img/schlieren/setup-diagram.png` | Optical layout |
| `assets/img/schlieren/cfd-mach.png` | CFD Mach field |
| `assets/img/schlieren/mach-disk-vs-npr.png` | Mach disk X/D vs NPR |
| `assets/img/schlieren/cell-spacing-vs-npr.png` | Shock-cell spacing vs NPR |

Schlieren page: also fill every `[bracketed]` value and remove the "In progress" badge
(in `projects/schlieren.html` and on the home-page card).

## Deploying
1. Create a public repo named exactly `ajabuilds.github.io`.
2. Upload the contents of this folder (keep the folder structure).
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site is live at https://ajabuilds.github.io within a minute or two.

## PDF version
Open any page in a browser and Print → Save as PDF; a print stylesheet hides navigation
and keeps figures and tables intact.
