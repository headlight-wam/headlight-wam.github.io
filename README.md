# HeadLight: Targeted Adaptation of World-Action Models via Interaction and Motion Heads

Project page for **HeadLight**: [paper (PDF)](HeadLight_arxiv.pdf).

Yuze Zhu, Jacky Li, Yusen Luo, Ken Jiankun Zheng, Chancharik Mitra, Trevor Darrell, Roei Herzig  
UC Berkeley · University of Toronto · USC · MIT

## Website

The page is a static site (`index.html` + `static/`) with no build step, served by GitHub Pages.

**Enable GitHub Pages:** repo **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, branch `main`, folder `/ (root)`. The site will be published at `https://<user>.github.io/<repo>/`.

**Preview locally:**

```bash
python -m http.server 8000
# then open http://localhost:8000
```

### Layout

```
index.html               page content
static/css/style.css     styles (colour tokens at the top of the file)
static/js/main.js        charts, tabs, rollout browser (all numbers from the paper's tables)
static/images/logo/      the lamp mark (transparent WebP), favicon, touch icon
static/images/figures/   figures cropped from the paper
static/images/rollouts/  real-robot keyframes (Fig. 15), one folder per task
.nojekyll                serve files as-is (skip Jekyll processing)
```

### To update

- **Code link:** search `index.html` for `TODO`. Add `href="<URL>"` to that link, then remove the `is-pending` class, `role` / `aria-disabled`, and the `<span class="soon">` badge.
- **Logo:** the mark in the hero and footer is an image (`static/images/logo/headlight-mark.webp`). The name next to it is live text (`.wordmark` in `style.css`), set in Nunito Sans italic with an ink-wash fill to match the logo's lettering, so the spelling can be edited in `index.html`.
- **Teaser video:** `static/videos/teaser/headlight_teaser.mp4` plus its poster `headlight_teaser.jpg` (the frame at 1.3 s). To replace it, re-encode the new master to the same names:
  `ffmpeg -i master.mp4 -map 0:v:0 -map 0:a:0 -map_metadata -1 -c:v libx264 -preset slow -crf 24 -g 90 -refs 4 -level:v 4.0 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart headlight_teaser.mp4` and
  `ffmpeg -ss 1.3 -i master.mp4 -map 0:v:0 -frames:v 1 -q:v 3 headlight_teaser.jpg`. If the running time changes, update the `1:38` label in `initTeaser` (`main.js`) and the caption in `index.html`. The play button sits at 65% of the frame height (`.teaser-disc` in `style.css`) so that it clears the poster's text; move it if the poster frame changes.
- **Figures:** each figure `<img>` carries its pixel `width` / `height` so the page does not jump while images load. Update them if a figure is replaced with one of a different size.
- **Author homepages:** wrap each name in the `.authors` list with `<a href="...">`.
