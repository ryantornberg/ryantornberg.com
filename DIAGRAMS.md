# Diagram system

The rules every figure on this site follows. The goal is that a set of drawings made months apart reads as one hand.

## 1. Does it earn its place?

A diagram is justified when it shows a **mechanism** a reader would otherwise assemble from prose: where data flows, which parts talk, what changes between two options, what state something moves through. If a sentence says it faster, write the sentence.

Two kinds of drawing carry a mechanism. **Boxes joined by one thick line** are steps that follow each other. **Boxes and arrows** show how parts connect. Pick by what the content does, not by how it looks.

Never draw: a list with boxes around it, a timeline of a project, an org chart of concepts, or a picture that restates the heading above it. A forecast chart is not a project timeline: it plots a measurement, and section 10 covers it.

One figure carries **one claim**, and the caption states that claim.

## 2. Maximize meaning per mark

Following Tufte's data-ink principle: every stroke either carries information or comes out. No decorative frames, no drop shadows, no gradients, no 3D, no icons, no logos. A box exists because something is a distinct component; a line exists because two things actually communicate.

Density ceiling: about seven boxes. Past that, split the figure or raise the level of abstraction.

## 3. Geometry

- **Grid:** all coordinates land on multiples of 4; prefer 8. Shared baselines and equal gaps are most of what makes a drawing look deliberate.
- **viewBox:** width 720 or 780; height to fit content. Never a preset aspect ratio.
- **Boxes:** height 56 (two text lines) or 72 (three). The markup says `rx="3"` and a stroke of 1.5; `site.css` draws every box with the look's corner and an outline of 2 pixels.
- **Thick lines:** `class="way"` inside a group that names the color, before the boxes in the markup so the boxes sit on top. It runs from one box edge to the next, is 4 pixels wide and has no arrowhead. A stop on a line is a `circle` with `class="at"`.
- **Line widths hold when a drawing stretches.** Boxes, thick lines and stops keep their width in pixels at any size.
- **Gaps:** 40 or more between a box edge and the next element. Text starts 16 inside its box.
- **Lines:** orthogonal or a single clean diagonal. No curves except a rounded feedback path.

## 4. Type

| Role | Size | Weight |
|---|---|---|
| Box title | 13 | 700 |
| Box body | 13 | 400 |
| Arrow or annotation label | 12 | 400 |

The font is Overpass, in reading weight or 700 and nothing between. Leave at least 5 units at the right of a label. Text never goes below 12 in the viewBox, and a label must fit inside its box: roughly `(box width - 32) / 6.5` characters per line at size 13.

Explanations belong in the caption, never in the drawing.

## 5. Color

- Every color is a name from `look.css`, so figures theme themselves in light and dark. A name that is not defined draws nothing, and the site checks fail on it.
- **One accent** (`var(--color-accent)`), and on a box or an arrow it always means the same thing: *the element the surrounding text is arguing about*. Used on at most one box and its connected path per figure. A row of steps on a thick line may share it, as in the workspace overview.
- **A thick line is in the accent.** Where two routes meet at one box, the route the text argues for takes the accent and the other is plain, so the two do not read as one. The other exception is the home page's career drawing, where the three lines are blue, green and purple (`--color-line-1`, `-3` and `-4`). Red stays off them, because it means an error.
- Fills: none, except a 15% accent tint to show proportion, and the page color on a box that a thick line runs under. No other fills.
- Color never carries meaning alone — the accented element is also labeled.

## 6. Arrows

- Every arrow is labeled, or its meaning is unmistakable from the boxes it joins. An unlabeled arrow means "related somehow", which is not information.
- **Solid** = flow, the normal path. **Dashed** = a constraint, a feedback path, or something that happens only on failure.
- Arrowheads are markers in the page's first `<svg>`, referenced by id: `#arw` is plain, `#arwb` blue and `#arwr` red. They are never images.

## 7. Legibility and accessibility

- Every figure has a second drawing for a phone, 360 units wide, so its labels are at full size on a 390-pixel screen. The wide drawing gives way at 760 pixels, and the career drawing at 1000, because it is wider. The career drawing runs sideways in both, so it fits on a phone's first screen. On a phone narrower than 390, labels shrink with the drawing, to about 10 pixels at 320.
- `role="img"` plus `aria-label` on every `<svg>`, carrying the **same claim as the caption** in one sentence. A screen reader user gets the claim, not a list of shapes.
- Contrast meets WCAG AA in both themes; the accent is checked on both grounds.
- No `<script>`, `<style>`, or `<foreignObject>` inside a figure. A diagram is complete with no script; a script may only play, step through or highlight what is already drawn.

## 8. Figure numbering and captions

The home page's career drawing has no caption and no number: its labels say it all. Every other figure has both. On the home page each figure also opens with a rule and a short heading, with its caption under them and its player last, so it is clear where one ends and the next starts. On every other page each section opens with the same strong rule, and a table inside one uses only the thin rule. Figures are numbered automatically by CSS (`counter(f)`), so inserting one never renumbers anything by hand. Numbers start at 1 on each page, so refer to a figure on another page by its subject and a link, never by its number. The caption:

- states the claim, e.g. "Two of the three sources maintain themselves; the third has no home unless someone gives it one";
- never says "Diagram showing…" or repeats the heading;
- stays one or two sentences.

## 9. Before publishing

1. Read the caption alone. Does it state a claim, and does the drawing prove it?
2. Cover the prose. Does the figure still make sense?
3. View at 390px wide. Is every label legible?
4. Switch to dark mode. Does the accent still read?
5. Delete one more mark. If nothing was lost, leave it deleted.

## 10. Charts

A chart follows every rule above, plus these:

- **Every number traces to Ryan's own records**, and the chart uses relative units (weeks, percentages) rather than internal ones (story points, dates, names).
- **Measured is solid; projected is dashed.** A reader must be able to tell which part of a line happened.
- **The accent marks the gap the caption argues about**, not a series.
- **Lines are 2 wide, gridlines are recessive** (`stroke-opacity` 0.25), and reference lines are thin and dotted with a label at the top.
- **No hover layer.** A chart has no hover layer, so the `aria-label` carries the key numbers.

## 11. Stepping and highlighting

- **Nothing moves on its own.** A change follows a button press, a pointer or keyboard focus.
- **On a stepped drawing the rest recedes and is never hidden.** Parts that are not current take the muted color, so every box stays a readable link and the drawing keeps its height.
- **Reduced motion is respected.** Fades run only under `prefers-reduced-motion: no-preference`.
- **A control never looks like part of a drawing.** A drawing's boxes are outlined and empty. A control is a filled pill, a round icon or plain accent text, in its own row or panel outside the drawing. Nothing has a shadow.
- **A thick line between rows** leaves one box and enters the next, because steps follow each other.
- **An arrow between rows meets the row it joins at its middle**, from the gap between boxes, unless it really comes from one box. A step that lights the arrow must not suggest one box feeds another.
- **A layer that is off hides its lines, never its boxes.** A box with no line left recedes to the muted color. The controls are plain checkboxes above the drawing, and every layer starts on.

## 12. Playing a drawing

`play.js` holds the runs of the home page's drawings. It finds a box by its bold words and a line by its `data-e` name, so the wide and the portrait drawing share one run.

- **The workspace overview and the digest's six moments play too**, through `workspace/replay.js`. Their steps are `data-n` numbers in the markup, and `data-step-names` holds what each step says.
- **The buttons are icons, in this order: Back, Play or Pause, Next.** Each is 44 pixels or more, and its `aria-label` says what a press does now. The names of the runs stay words.
- **The name of what plays stands beside the buttons**, such as "One change, start to finish". It is a name, never an instruction, and Play's `aria-label` repeats it.
- **No instructions.** Nothing tells the reader to press Play or choose a box. The line of words shows only during a step, and takes no room before one.
- **A run starts only when the reader presses Play, picks a run or chooses a box.** Play can be paused, and stops at the last step.
- **Each step lights the box that acts and the line that led to it**, and says in one or two sentences what happens. The sentence claims nothing the caption or the drawing does not support.
- **A failure is a run of its own.** The step where it stops turns red, and the sentence says what happens to the work.
- **Rename a box or a line in both drawings and in `play.js` together.** The site checks fail when a step lights nothing.
- **The dashes move along a lit line only while a run plays**, and never under reduced motion.
