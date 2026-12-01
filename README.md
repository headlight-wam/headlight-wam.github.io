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
favicon.ico              tab icon fallback (16 / 32 / 48 px)
static/css/style.css     styles (colour tokens at the top of the file)
static/js/main.js        charts, tabs, rollout browser (all numbers from the paper's tables)
static/images/logo/      the lamp mark (transparent WebP), favicons, touch icon
static/images/figures/   figures cropped from the paper
static/images/rollouts/  real-robot keyframes (Fig. 15), one folder per task
.nojekyll                serve files as-is (skip Jekyll processing)
```

### To update

- **Code link:** search `index.html` for `TODO`. Add `href="<URL>"` to that link, then remove the `is-pending` class, `role` / `aria-disabled`, and the `<span class="soon">` badge.
- **Logo:** the mark in the hero and footer is an image (`static/images/logo/headlight-mark.webp`). The name next to it is live text (`.wordmark` in `style.css`), set in Nunito Sans italic with an ink-wash fill to match the logo's lettering, so the spelling can be edited in `index.html`.
- **Icon:** the favicons and the touch icon are the lamp head cropped from `headlight-mark.webp` (the square `300,70 – 540,310`) on the page's cream background. Regenerate `favicon.ico`, `favicon-32.png`, `favicon-192.png` and `apple-touch-icon.png` from the same crop if the mark changes.
- **Figures:** each figure `<img>` carries its pixel `width` / `height` so the page does not jump while images load. Update them if a figure is replaced with one of a different size.
- **Author homepages:** wrap each name in the `.authors` list with `<a href="...">`.
