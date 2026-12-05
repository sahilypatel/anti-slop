# DESIGN PLAN — Hulme & Pyatt, handmade red brick

```
DESIGN PLAN
Subject:            Hulme & Pyatt (assumed, fictional): a family brickworks in Tunstall, Stoke-on-Trent,
                    hand-throwing red stock bricks from Etruria Marl and firing them in two intermittent
                    downdraught kilns. Sells by the thousand to builders, and sells laid sample panels
                    to architects who need to match or specify a red. (assumed)
Audience & job:     Conservation architects, specifiers and self-builders choosing a red brick for a
                    planning submission; they land from a search or a colleague's link, mid-project,
                    with a red in mind. Single verb: ORDER (a sample panel).
Proof available:    None real. No testimonials, no logos, no stats band. Prices, firing dates and kiln
                    figures are concept data and labelled as such in the footer.
Voice:              plain, exact, kiln-floor dry (a works foreman explaining to an architect).
                    Anti-adjective: heritage-wistful.
Desire:             In 3 seconds: "I want to touch that wall." Warmth, appetite for material, and RED
                    everywhere: the page is a red room. Moment of desire: a real-time 3D sample panel,
                    laid course by course in raking light, standing on the red field; second, the
                    full-bleed kiln photograph where bricks shade from orange to plum.
Native material:    Etruria Marl · the clot (thrown lump of clay) · sanded wooden mould · the frog and
                    its maker's stamp · kiln setting (lattice stack) · fire face vs. front of kiln ·
                    kiss marks · bonds (stretcher, English, Flemish, stack) · 215 × 102.5 × 65 mm,
                    10 mm joint · lime mortar · sample panel · "per thousand" pricing · firing schedule
                    · header / stretcher / closer · courses.
Signature move:     The live demo: the hero IS the sample panel, a real three.js wall you re-lay in your
                    own bond, kiln blend and mortar before ordering exactly that panel.
Hero composition:   One object on a field (Leica/Oura principle) on a red color field: the wall stands
                    on the red floor, lit by one raking light; the headline sits above-left in open
                    field, and the order sentence (bond / blend / mortar as inline choices) is the
                    support line. Chosen because the product is a physical, configurable object.
References:         Wise (one owned color flooded until it is the brand, recognisable from a thumbnail);
                    Cal.com (the hero does the job: the configuration IS the order);
                    Teenage Engineering (one material language, lit one way, for every visual).
Type:               One family: Archivo (variable, wdth 62–125). Display at wdth 125 (expanded),
                    wght 500, because a brick face is wide and low (215 × 65, 3.3 : 1) and maker's
                    stamps are wide capitals; H1 clamp(2.75rem → 7rem), tracking −0.035em, lh 0.92.
                    Text at wdth 100, 400/500, 17px/1.5, max 62ch. Tabular figures for sizes/prices.
                    No mono, no serif.
Color:              --kiln-heart  #A52B21  field (bricks from the heart of the kiln) — the page ground
                    --lime        #F2EADE  text on red, buttons, the order sheet (lime mortar)
                    --lime-dust   #EBD6C8  secondary text on red (5.0:1)
                    --fire-face   #4D1C1A  overfired plum — footer, deep shadows
                    --front       #CE6234  front-of-kiln orange-red — swatches and 3D only
                    --soot        #20120F  ink on lime
                    Background: a color field, because the brief is red and the product is red;
                    neutrals are mortar and soot, so red is the only saturated color.
Layout:             12-col, 80px desktop margins / 20px mobile, 24px gutters. Left aligned.
                    Hero:
                    ┌──────────────────────────────────────────────────────────────┐
                    │ [H&P stamp] Hulme & Pyatt   Bricks Bonds Kiln Samples  [Order]│
                    │                                                              │
                    │ The kiln                                                     │
                    │ decides the red.              ┌──── 3D wall panel ─────┐      │
                    │                               │  ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤  │      │
                    │ Lay me a panel in [Flemish]   │  ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤  │      │
                    │ bond, [kiln-run] reds, [lime] │  ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤  │      │
                    │ mortar.                       └────────────────────────┘      │
                    │ [Order this panel  £38]       ░░░ soft shadow on red ░░░      │
                    └──────────────────────────────────────────────────────────────┘
Sections:           1 Hero — object on field (live wall)
                    2 Kiln — full-bleed photograph, caption
                    3 Three reds — photo plus list (asymmetric 7/5)
                    4 Bonds — four scale drawings in a row (index of drawings)
                    5 Making — tall photograph, short dated sequence (real steps, durations)
                    6 Order sheet — lime paper, price table (document)
                    7 Footer — address, next firing, legal entity
Shape & depth:      Sharp 0px everywhere (brick arrises, stamped plates); 2px only on the focus ring.
                    Depth from the 3D light and photographs; 1px hairlines in lime at 22% on red.
                    No CSS shadows.
Imagery:            Level 1–3: the product in real 3D (three.js, MeshPhysicalMaterial, procedural
                    sand-faced normal/roughness maps, red-room PMREM environment, ACES tone mapping,
                    PCF soft shadows, one raking key) + three generated documentary photographs.
                    Art direction (all three): one low, warm raking light from frame left (open kiln
                    wicket or shed door, early morning); 35–50mm documentary lens at working
                    distance; Portra-like grade, warm reds, lifted plum blacks, fine grain; no text,
                    no faces, no sheen.
                      a) kiln.jpg 16:9 — inside a downdraught kiln the morning after firing; lattice
                         setting of bricks shading orange (door) → plum (fire bags); dust in the light.
                      b) three.jpg 4:3 — three handmade bricks on a scarred bench: front, heart, fire
                         face; frogs down; kiss marks visible.
                      c) throw.jpg 3:4 — forearms throwing a clot of wet red marl into a sanded
                         beech mould, sand flying; cropped at the elbows.
Motion:             One orchestrated moment: the panel is laid bottom-up, course by course
                    (bricks settle 120mm down onto the bed, 40ms stagger per course, ~1.6s total);
                    re-laid when the bond changes. Drag to turn the panel ±35°. Everything else
                    still. Hover 160ms. Reduced motion: panel appears laid, no drag inertia.
Copy:               H1: "The kiln decides the red."
                    Support (interactive): "Lay me a panel in [Flemish] bond, [kiln-run] reds,
                    with [lime] mortar." + one line: "We lay it at the works, photograph it in
                    daylight and post you six loose bricks from the same firing."
                    CTA: "Order this sample panel" (next screen title: "Your sample panel").
Defaults rejected:  1. Glossy floating brick in the hero (brand-name object) → a configurable sample
                       panel, the thing architects actually order, on a floor with a shadow.
                    2. Dark page with a red accent → the page IS kiln red; mortar-lime does the
                       neutral work, red is the ground, not a highlight.
                    3. Light serif "heritage" headline → expanded Archivo at 500, proportioned like
                       a brick face and a maker's stamp.
                    4. "Our Process 01/02/03" → the real making sequence with its real durations,
                       next to a photograph of the throw.
                    5. Stats band ("120 years, 10M bricks") → none; one concept-labelled kiln fact.
```

---

# CRITIQUE

```
CRITIQUE
Slop Index:          1 (hero 0 by strict reading; page 1)
                     +1 Second-order "headline left, object right": on desktop the panel stands to
                        the right of the order sentence. Justified: the composition is "one object
                        on a field" with the headline spanning the top, there is no control strip,
                        and the controls are words inside a sentence. Mobile recomposes to
                        headline, panel, sentence, action.
                     Checked and clear: brand name as object (the brand is Hulme & Pyatt; the 3D
                     is the product being ordered, configurable, and explains bonds), serif reflex
                     (expanded Archivo 500), mono (none), eyebrows (none), gradients (one radial
                     that depicts the door light on the field), glass/shadow soup (one shadow, on
                     the menu), round stats (none), invented proof (none; concept data labelled in
                     the price table caption, image captions and footer), banned phrases (none),
                     motion (one orchestrated lay; nothing fades on scroll).
                     slop-check.mjs: 0 mechanical tells.
Screenshot moment:   The red room: a real-time sample panel of handmade bricks, turned in a low
                     raking light, throwing one long plum shadow across a floor that is the page's
                     own red, with "The kiln decides the red." above it. Second: the full-bleed
                     kiln, salmon at the door to plum at the fire bags.
Tests failed/fixed:  Round 1
                     - Craft bar (3D): first render looked like a game asset: flat faces,
                       white mortar, cartoon-saturated reds. Fixed with broader, softer thrown
                       folds in the normal map, firing mottle and kiss-mark bands in the albedo,
                       desaturated per-brick colours with end-to-end flashing, a raking key at
                       about 75° to the face, raked (8 mm recessed) joints, darker lime mortar with
                       its own grain map (it had inherited the brick's creases and read as cracked
                       plaster), tighter shadow frustum, 18° lens.
                     - Squint/hero: panel crowded the headline and the bottom edge; reframed.
                     - 390px: kiln caption illegible over bricks; moved to solid plum below the
                       photo, recropped to keep the door-to-fire-face gradient.
                     - Real content: order table's "Ready" column wrapped to three lines; nowrap.
                     - Native material: the Heart swatch vanished into the Heart-red field;
                       hairline outline (the joke that the page is painted in it survives).
                     - Bond drawings too small to read the bond; 4 × 7 bricks, stronger header fill.
                     Round 2
                     - Screenshot test caught the panel mid-lay: the render loop stopped one frame
                       before the bricks settled, and the mortar rose a full course ahead of the
                       bricks. Fixed the loop (always paints the settled frame), clock starts on
                       first rendered frame after shader compile, mortar rises bed by bed.
                     - Desire: the dragged (turned) view beat the default; default yaw now 0.42 rad
                       so the end grain catches the light and the shadow reads.
                     - 390px tap targets: the inline choices were ~28px tall; first fix (padding)
                       broke the sentence's leading because buttons are inline-block; replaced with
                       a 44px invisible ::before hit area.
                     - <figure> default margins inset the "full-bleed" kiln photo; zeroed.
                     - 360px: no horizontal scroll; longest hero word fits. Reduced motion: panel
                       renders fully laid at 400ms. Keyboard: choices reachable after the nav;
                       menu has arrow keys/Escape; panel turns with arrow keys.
                     - Swap test: Etruria Marl, Tunstall, kiln positions, firing date, bonds:
                       nothing survives a logo swap. Thumbnail at 300px: red field, wall, one line.
                     - Skeleton: object-on-field / full-bleed photo / list + photo / four
                       drawings / bleed photo + dated sequence / form + table / footer.
Removed accessory:   The spec caption under the panel ("Sample panel, 1,340 × 900 mm, 12 courses").
                     It was a spec readout under the visual; the size lives in the order table.
                     Page did not get worse.
Human must supply:   Real photographs of the works, kiln and bricks (all three images are
                     generated and labelled "Concept image"); a real brickworks' prices, lead
                     times, firing dates, kiln capacity (18,400) and firing curve; postcode,
                     phone, company number; a real order endpoint (the form only confirms
                     locally); verification of the bond notes against the client's own practice.
```
