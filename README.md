# ryantornberg.com

Source for Ryan Tornberg's personal site: static HTML and CSS with no build step. It has five scripts: `theme.js`, the bulb in the menu, which switches between light and dark (until it is pressed, the page follows the device); `play.js`, which plays and steps the home page's drawings and moves its year slider; `workspace/replay.js`, which steps through the recorded-run figure, and plays and steps the workspace overview and the digest's six moments; `workspace/rail.js`, the Sections button on the long pages, which opens the list of sections; and `digest/layers.js`, which turns the layers of the digest page's map on and off. Each page works with none of them.

## Pages

- `index.html`: the home page.
- `workspace/index.html`: the agent workspace field guide: the overview drawing, the results, a recorded run, the list of parts and sections 1 and 2. A few lines in its head send old links to sections 3 to 21 on to their new pages.
- `workspace/structure/`, `workspace/how-work-flows/`, `workspace/safety-net/`, `workspace/adopting/`: the rest of the guide, sections 3 to 21.
- `workspace/parts/index.html`: the parts list. A script writes it from its rows; do not edit it by hand.
- `digest/index.html`: how the morning digest is built.
- `privacy/index.html`: the privacy page for the digest's Google sign-in.

Every page loads `look.css`, then `site.css`, and `theme.js`. `look.css` holds the colors, sizes and shared parts. It is a copy of the stylesheet my own pages share, so it is never edited here. `site.css` holds this site's own rules and uses only the names `look.css` defines. The menu, the header and the guide's list are written into each page, between `<!--shell-->` marks, by a private script that copies them from `workspace/index.html`. Change them there only. The typeface is Overpass, served from this repository (`overpass.woff2`, SIL Open Font License, in `overpass-OFL.txt`). The contact icons are from Carbon (`@carbon/icons`, Apache-2.0). Each page loads its stylesheet and scripts with a `?v=` date on the address. Change that value in every page that loads it whenever one of those files changes, so a browser never pairs a new page with an old stylesheet or script. Figures follow `DIAGRAMS.md`.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy (GitHub Pages)

Pushing to `main` publishes the site. GitHub Pages serves the repository root with no build step, usually within a minute or two.

- **Custom domain:** the `CNAME` file holds `ryantornberg.com`. The domain's DNS points four A records at GitHub Pages and a `www` CNAME at `ryantornberg.github.io`.
- **HTTPS:** GitHub provisions the certificate. If it is missing rather than pending, remove and re-add the custom domain in the repository's Pages settings. That rewrites `CNAME` as a commit, so pull before your next edit.

## Content rules

- Describe the type of work, never employer-specific details, ticket numbers or unfixed issues.
- Don't publish the resume here. The contact block says "sent on request".
- Review every quarter. A stale site is worse than none.
