# Midpoint — gradient pack landing page

```
DESIGN PLAN
Subject:            Midpoint (assumed name), a downloadable pack of 48 gradients for designers,
                    made by a two-person studio, Low Sun Studio (assumed). Every gradient is mixed in
                    OKLCH instead of sRGB, so the halfway colour keeps its chroma instead of sliding
                    to grey. Ships as CSS (`linear-gradient(in oklch, …)` + baked fallback stops),
                    SVG, 16-bit Display P3 PNG, a Photoshop .grd and a Figma library whose styles
                    carry 15 baked stops each (Figma and Photoshop blend in sRGB, so the OKLCH path is
                    traced with extra stops). $39 personal / $129 studio (assumed, concept pricing).
Audience & job:     Brand, UI and motion designers who already know what banding and a muddy
                    midpoint look like; they land from a tweet or a newsletter link, with Figma open
                    in another tab, deciding in under a minute whether this is better than the free
                    stuff. Single verb: BUY.
Proof available:    None. No customers, no testimonials, no download counts. The only "proof" is
                    real, computable colour math, which the page shows live (chroma at the midpoint,
                    computed in the browser). No proof section.
Voice:              Exact, sensual, dry. Anti-adjective: dreamy.
Desire:             Envy + "I want that on my screen": a huge, clean, P3 gradient at real fidelity
                    with no banding and a saturated middle. Moment of desire: the hero specimen,
                    edge to edge, blooming from sRGB grey to OKLCH colour on load; second beat, the
                    gradient printed as a poster in raking studio light.
Native material:    colour stops · the Photoshop gradient editor's stop rail and its midpoint
                    diamond · interpolation space (sRGB vs OKLCH) · chroma · banding and dither ·
                    16-bit depth · Display P3 gamut · the .grd file · fan decks and paint strips ·
                    mineral pigment names (cadmium, cobalt, viridian) · Riso ink names (Federal Blue,
                    Fluorescent Pink, Sunflower) · street-light sources (sodium, mercury vapour,
                    tungsten) · ISO 3664 neutral-grey viewing surround.
Signature move:     The live demo: the hero is a full-bleed gradient specimen rendered live in OKLCH
                    on a canvas, under a Photoshop-style stop rail whose midpoint diamond you can
                    drag, with a switch that shows the same gradient going grey in sRGB.
Hero composition:   Stacked: headline row above a full-bleed product specimen, because the product
                    is the gradient and it needs the whole width to be judged; the stop rail sits
                    directly under it so the control and the result share one axis.
References:         Klim / Grilli Type (foundries present type as huge specimens with the controls
                    beside them; I present gradients the same way) · Cal.com (the hero does the job
                    of the product, live) · Teenage Engineering (a dense index of real things as
                    confidence: here, the 48-strip fan deck).
Type:               Familjen Grotesk (display + text): a Swedish grotesk with sharp, slightly odd
                    joins; designers will clock it as chosen, not defaulted. Display 400–500,
                    ~96 px desktop / 46 px mobile, tracking −0.035 em, leading 0.95. Body 17 px/1.5.
                    JetBrains Mono only for values you could paste (oklch() values, CSS, file
                    names); never for labels.
Color:              The UI has no colour. All colour belongs to the gradients.
                    --booth  oklch(0.935 0 0)  #E9E9E9  ground: ISO 3664 neutral surround; a tinted
                                                         ground would skew how the gradients read
                    --proof  oklch(0.975 0 0)  #F7F7F7  raised surfaces (price table)
                    --carbon oklch(0.18 0 0)   #161616  ink, primary buttons
                    --graphite oklch(0.45 0 0) #5B5B5B  secondary text (6.0:1 on booth)
                    --hairline oklch(0.85 0 0) #CFCFCF  1 px rules
                    Neutrals deliberately at chroma 0 (rule says tint; the subject says don't).
Layout:             12 col, 24 px gutters, 56 px desktop margins, 1328 max; the specimen and the
                    fan deck break the grid to full bleed. Left aligned. Dense where scanning
                    (index), airy where judging (hero, photos).

                    ┌──────────────────────────────────────────────────────────────┐
                    │ Midpoint        In use  Gradients  Files  License  [Buy $39] │
                    │                                                              │
                    │ No grey in the middle.                  48 gradients mixed   │
                    │                                         in OKLCH… [Buy $39]  │
                    ├──────────────────────────────────────────────────────────────┤
                    │██████████████ live OKLCH canvas, full bleed ██████████████████│
                    │ 18 Tungsten → Blue hour              [OKLCH|sRGB]  ‹ ›       │
                    ├──────────────────────────────────────────────────────────────┤
                    │ ■━━━━━━━━━━━━━━━━━━◆━━━━━━━━━━━━━━━━━━━━■  halfway chroma .14 │
                    └──────────────────────────────────────────────────────────────┘
Sections:           1 Hero: headline over specimen
                    2 In use: asymmetric photo trio
                    3 Gradients: 48-strip fan deck
                    4 Grey middle: narrow essay + figure
                    5 Files: tree beside snippet
                    6 Buy: price table, one action
                    7 Footer: maker, legal, concept note
Shape & depth:      Artwork 0 px (it is a print/file, not a widget); controls 4 px (precise tool).
                    No shadows anywhere; depth from hairlines and the photos.
Imagery:            Level 1 (the real product) is the canvas/CSS gradients themselves. Level 2-ish:
                    three generated mockups of real gradients from the pack in use, labelled as
                    generated. Brief for the set: one studio, one light, one grade.
                    A) 70 × 100 cm print of gradient 18 pinned to a pale plaster wall; late-afternoon
                       sun raking from the left through a window, soft window-frame shadow edge;
                       50 mm, eye level, slight film grain, neutral grade; 3:4; no text.
                    B) A phone face-up on a worn birch-ply desk next to a pencil and a paper Riso
                       proof, screen showing gradient 01 only (no UI, no text); same window light;
                       3:4 overhead-ish 35°.
                    C) Stack of matte paper box sleeves / notebooks printed with gradient 29 on a
                       concrete windowsill, same light; 4:3; no text, no logos.
                    Each generated with a render of the real gradient as a reference image.
                    Reject: CGI sheen, symmetry, text, oversaturation, bokeh soup.
Motion:             One orchestrated moment: on load the hero canvas renders the gradient as sRGB
                    would (grey middle) then blooms to OKLCH over ~1.4 s while the switch slides.
                    Feedback: hovers 160 ms, rail drag live, index strip hover 200 ms. Reduced
                    motion: final frame, no bloom.
Copy:               H1 "No grey in the middle."
                    Support "48 gradients mixed in OKLCH, so the halfway colour is as vivid as the
                    ends. CSS, Figma, SVG and 16-bit P3 files."
                    CTA "Buy Midpoint for $39"
Defaults rejected:  1. Grid of rounded gradient squares → a single-column fan deck of 48 abutted,
                       sharp, full-width strips with names from pigments, inks and street lights.
                    2. Light serif or Clash/Satoshi display → Familjen Grotesk at 400–500.
                    3. Purple-blue mesh-blob hero "wallpaper" → a labelled, controllable specimen
                       with a stop rail and a real interpolation switch.
                    4. Accent colour + cream ground → zero-chroma booth grey and no UI accent,
                       because the gradients are the only colour that should exist.
                    5. Testimonials / "used by 10,000 designers" → none; the colour math is shown.
                    6. Three-tier pricing cards → a two-row license table.
```

## Changes made during the build (vs. the plan)

- Six gradients (01, 04, 10, 25, 29, 34) were redesigned so their OKLCH paths stay inside sRGB. The first
  build gamut-fitted them on the fly, which either left visible ridges (the red channel bottoming out in
  01's teal) or, smoothed harder, turned them dull, which contradicts the headline. The fit stays as a
  safety net only (dips of 7% or less now).
- Stops run through a monotone cubic spline in OKLCH ("eased stops"), so multi-stop gradients have no
  kinks at the stops. Measured: 01's red channel went from a hard V at 5/255 to a gentle curve at 34/255.
- The sRGB toggle and the explainer compare the same **two end colours** mixed in sRGB (what a designer
  gets by dropping them into Figma) against the shipped gradient. With the middle stops included, the
  sRGB mix barely differed (0.115 vs 0.130 chroma), so the demo didn't prove anything.
- The explainer uses gradient 01 rather than textbook #FFFF00 → #0000FF: the pure pair leaves the gamut
  so far that an honest in-gamut OKLCH render ends duller than the sRGB one at the blue end.

```
CRITIQUE
Slop Index:          Hero 0. Page 2.
                     +1 More than two saturated colours: the 48 strips in the index, the photos and
                        the specimen. They are the product; the interface itself has zero chroma and
                        no accent, so nothing in the UI competes with them.
                     +1 Generated-image tell: the box shot is slightly too clean (crisp edges, even
                        ink). It was mirrored so all three shots share the same light from the left. It
                        is labelled as a generated mockup.
                     Considered and not counted: "abstract gradient wallpaper as hero" (the hero
                     gradient is the product, labelled, with stop values, a working rail and a working
                     interpolation switch; the brief asks for exactly this); "mono labels" (mono only
                     for oklch() values, CSS and file paths, which are things you paste);
                     "→ on every link" (arrows appear only inside gradient names, meaning from → to).
slop-check:          1 mechanical tell: "decorative gradients: 48 elements". These are exactly the
                     48 product strips in the index. The one decorative gradient (a rule above Buy)
                     was removed.
Screenshot moment:   The full-bleed 01 Cadmium yellow → Cobalt specimen at 1440 px, and the moment
                     you flip it to sRGB and the middle turns to mud; second, the print in raking
                     window light.
Tests failed/fixed:  Default/real-content: "Copy CSS" overlapped long names → its own column.
                     Squint: the mono values column took ~330 px from the strips (the product) → cut;
                       the values moved under the stops in the hero rail, where a gradient editor puts them.
                     Native material / craft: visible ridge in the hero's teal (gamut clip) → gradients
                       redesigned in-gamut + spline path (see above).
                     Demo honesty: the sRGB toggle barely changed → it now compares the two end colours.
                     Chart: the sRGB line overflowed the top and labels collided → rescaled, relabelled.
                     Skeleton: Files and Buy were both "text left, table right" back to back → Buy
                       recomposed as a horizontal giant-price row above the license table.
                     390 px: index names truncated mid-word → wrap; diamond crowded the number →
                       wider column; segmented buttons 40 → 44 px; nav buy link given a 44 px target.
                     2560 px: flat end colours ran ~600 px per side → the rail now spans the viewport
                       minus margins.
                     Lazy-loaded phone image missed the first paint → eager.
                     Passed: swap (thesis, OKLCH rail, pigment/Riso/street-light names), thumbnail
                     (one focal point), read-aloud (no banned phrases), no horizontal scroll at
                     360/390/1100/1440/2560, keyboard (diamonds are sliders with arrow/Shift/Home
                     keys, rows are buttons, aria-pressed toggle), reduced motion (no bloom), no
                     console errors.
                     Reference (Klim/Grilli specimens, Cal.com): the specimen-with-controls holds up;
                     the headline row above it is more conventional than either reference.
Removed accessory:   The headline/support fade-up (a second motion competing with the bloom), and
                     the gradient rule above Buy. Neither was missed.
Human must supply:   The real pack and its files (counts, sizes, formats as shipped); the real studio
                     name, legal entity and address; real prices, license text, refund policy and
                     checkout URLs; real photographs of printed/packaged gradients to replace the
                     three generated mockups (which only approximate gradients 18, 01 and 29); a
                     launch check of "Figma still mixes in sRGB"; a designed OG image and 404.
```
