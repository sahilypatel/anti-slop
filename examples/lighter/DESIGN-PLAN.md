# Kiribi Nº 1 — Design Plan

```
DESIGN PLAN
Subject:            Kiribi (assumed), a two-person workshop in Tsubame, Niigata, making one
                    object: the Nº 1, a soft-flame butane lighter whose case is raised by hand
                    from a single 0.8 mm brass sheet over iron stakes (tsuiki), so it has no seam
                    and every facet on it is a hammer blow (assumed). Made to order, ¥168,000+.
                    The name is the Edo custom of striking flint over someone's shoulder as they
                    leave the house. All figures, prices, address are concept data, labelled.
Audience & job:     Someone buying one lighter to keep for decades (or a gift with initials):
                    cigar and pipe smokers, people who light candles every night, collectors of
                    hand-made metal objects. They arrive from a magazine mention or a friend's
                    lighter on a dinner table. Single verb: RESERVE.
Proof available:    None real. No testimonials, press, or logos. Proof is the making itself
                    (process, material, repair promise), shown in photographs and plain words.
Voice:              Quiet, exact, warm. Anti-adjective: precious.
Desire:             In three seconds: a hush, the want to hold it. Moment of desire: the hero
                    photograph. A hand in a dark room, lid open, the flame just caught, its light
                    raking across hundreds of hammer facets. The page "strikes" it: the photo
                    starts black and the flame catches.
Native material:    tsuchime (hammer marks) · iron stakes (ateboku) · annealing forge · 0.8 mm
                    brass sheet · knurled striking wheel · ferrocerium flint · perforated
                    chimney · five-knuckle hinge · butane valve · flame-height screw · niiro
                    (boiled patina) · single-point graver · hallmark punch · kiribi (切り火)
                    ritual, "kachi-kachi" · the sequence open, strike, hold, close
                    Native colour: unlacquered brass, soot, flame-lit paper, the blue root of
                    a butane flame. Native type: monoline engraving from a single-point graver.
Signature move:     The photograph: every image on the page is lit by one flame and nothing
                    else, and the page itself is the dark that flame works against.
Through-line:       Hero: the photo is black until the flame "catches" (the strike).
                    The case: a macro of the hammer marks, readable only because the flame rakes
                    across them.
                    The flame: an annotated plate of chimney, wheel, flint, and flame, lit by
                    itself.
                    Ritual: no image at all, the one unlit section: just the custom of two sparks.
                    Order: the last picture is the lighter closed, its flame passed to a candle.
                    The page ends the way you use it: open, strike, hold, close.
Identity:           Wordmark "kiribi" drawn as monoline SVG, as a single-point graver cuts it
                    (round ends, one stroke weight). The three i's are dotted with hammer facets:
                    three irregular polygons, each a different shape, solid.
                    [Revised in build: the first version used slanted "spark" strokes, which read
                    as acute accents ("kíríbí") and as "//" at large scale.]
                    Owned device: the hammer facet, meaning "a point on the object, made by hand".
                    Appears in: wordmark i-dots ×3, favicon, the annotation pins on the flame
                    plate, the finish selector in the order form, the footer wordmark at full width.
                    Image rule: lit by one flame, in frame or just outside it. Nothing else.
Hero composition:   Full-bleed image with type over it (A24 / Climeworks): the photograph is the
                    product, the light, and the mood at once. Type sits in the dark the flame
                    doesn't reach.
References:         Aman (one breathtaking image, almost nothing else, small UI);
                    Leica (the object photographed like a hero, engineering after desire);
                    Aesop (quiet, exact copy and warm darkness carrying a luxury object).
Type:               Archivo (variable, wdth 62–125). Display: wdth 118, wght 300–350,
                    sentence case, 88 px desktop / 44 px mobile, tracking −0.025 em, lh 0.98.
                    Reason: hallmarks and engraved plates use wide letters; the expanded cut
                    echoes the graver without costume. Body: Archivo wdth 100, 400, 17 px/1.55.
                    One family. Tabular numerals for prices. Small labels sentence case, no
                    tracked caps.
Color:              --soot      #090705  background, sampled from the shadows of the photographs
                                         so every image dissolves into the page
                    --smoke     #14100C  raised surface (inputs, the base plate)
                    --tarnish   #2B241D  hairlines, oxidised brass in the recesses
                    --brass     #BBA27B  secondary text (8.2:1 on soot)
                    --brass-lit #D9B97F  the one accent: brass where the flame catches it
                                         (initials, selected finish, focus, footer mark)
                    --lamp      #EDE4D4  text and the reserve button, paper lit by a flame
                    [Revised in build: a flame-root blue #3358C6 button read as a software CTA
                    beside Aman/B&O. Now there is no UI blue; the only blue on the page is the
                    root of the flame in each photograph.]
                    Background reason: the image rule makes the page night.
Layout:             12 col, 32 px gutters, 64 px margins desktop, 20 px mobile, max 1440.
                    Mostly left-aligned. Slow-reader density: lots of air.
                    Hero (1440×900):
                    ┌──────────────────────────────────────────────────────────┐
                    │ kiribi         The case  The flame  Engraving  Care  [Reserve]
                    │                                                          │
                    │                                   ▓▓ hand + lighter ▓▓   │
                    │                                   ▓▓  flame (light)  ▓▓  │
                    │ Hammered from one                 ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓    │
                    │ sheet of brass.                                          │
                    │ support line (2 lines)                                   │
                    │ [Reserve a Nº 1]  From ¥168,000           ⟋ Strike again │
                    └──────────────────────────────────────────────────────────┘
Sections:           1 Hero: full-bleed photo, type over
                    2 The case: staggered statement, right-bleeding macro
                    3 Ritual: type alone, large
                    4 The flame: centred annotated plate
                    5 Engraving: live initials tool
                    6 Care: ruled four-row ledger
                    7 Finishes: full-bleed labelled band
                    8 Order: closing image + form
                    9 Footer: giant wordmark, address
                    [Order revised in build so photographs and type alternate.]
Shape & depth:      4 px radius (the case's rounded vertical edges), on buttons and inputs only.
                    No shadows. 1 px hairlines in --tarnish. Depth from photographs only.
Imagery:            Level 1–3 (product, hands, material macro), generated, art-directed.
                    Product (verbatim in every prompt): small rectangular soft-flame butane
                    lighter ~6 cm tall, hand-hammered unlacquered brass case covered in small
                    irregular hammer facets, hinged lid flipped open to the right, short
                    perforated steel chimney, knurled steel striking wheel.
                    Light: one small butane flame (yellow, blue root), ~1900 K, nothing else.
                    Lens: 50–100 mm equivalent, close, slightly below eye level, f/2.8.
                    Grade: warm brass highlights, deep brown-black shadows, fine film grain
                    (Portra 800 pushed), no teal. Surfaces: dark walnut, iron, skin.
                    Set: (a) hero hand + lit lighter, 16:9, left 55% dark for type;
                    (b) macro of hammered case raked by flame; (c) chimney/wheel/flame macro
                    for annotation; (d) closed lighter beside a candle it just lit.
Motion:             One orchestrated moment: the strike. Hero photo at brightness 0, a 60 ms
                    spark flash, a dip, then the flame catches to full over ~900 ms with a
                    slight flicker; type is already there. After it catches, the photo keeps a
                    ±3% brightness flicker while on screen. (A "Strike again" button was cut.)
                    Feedback: hover 160 ms, one property. Reduced motion: photo shown lit, no
                    flicker.
Copy:               H1 "Hammered from one sheet of brass."
                    Support: "The Kiribi Nº 1 is a soft-flame lighter, raised by hand over iron
                    stakes in Tsubame, Niigata. Every mark on the case is a hammer blow."
                    CTA: "Reserve a Nº 1"
Defaults rejected:  1. Didone/serif display in gold for "luxury" → wide monoline grotesk from
                       the engraver's hallmark, light weight.
                    2. Champagne-gold gradient accent → flat brass sampled from the photographs,
                       used sparingly; the flame's blue lives only in the photos.
                    3. Lighter floating on a seamless backdrop / 3D render → only flame-lit
                       photographs, hand-held, in a real dark room.
                    4. "As seen in" press logos, five-star quotes → no proof section; a repair
                       promise and the making are the evidence.
                    5. Centered hero with lighter in the middle → full-bleed, left-aligned type
                       in the dark third.
```

---

```
CRITIQUE
Slop Index:          1 (hero: 0). Mechanical checker (slop-check.mjs): 0 tells, both rounds.
                     • "Tasteful palette by reflex" (near-black + muted brass accent): partially
                       true. Kept because the image rule makes it literal, not a mood: the ground
                       is sampled from the photographs' shadows, the accent is the material of the
                       object, and the radius (4 px, the case's edges) and absence of tracked
                       labels break the rest of the pattern.
Screenshot moment:   The hero: a hand in the dark, lid open, the flame just caught and raking
                     across hundreds of hammer facets, with the photo struck from black on load.
                     Runner-up: the flame plate floating in the page's dark with its four pins.
Tests failed/fixed:  Round 1
                     • Squint/thumbnail: headline orphaned "one" and ran into the hand → re-broken
                       by meaning ("Hammered from / one sheet / of brass."), 82 px, image shifted.
                     • Identity: slanted spark tittles read as accents, "kíríbí" → i-dots
                       redrawn as three different hammer facets; the facet became the device
                       (pins, finish selector, favicon).
                     • Ritual "//" device read as code comments → removed; section is type alone.
                     • Flame plate and candle showed a visible box against the page → masks fade
                       them into the ground, which is itself sampled from the photographs.
                     • Footer margin collapsed onto the reserve button (.wrap overrode margin)
                       → fixed.
                     Round 2
                     • Facet pins drew half a box off (use + symbol viewBox origin) → fixed.
                     • Real-content: four initials ("M.A.K.O.") clipped the preview at 1440 and
                       390 → preview scales to its column.
                     • 320/360/390/1440/2560: no horizontal scroll, no console errors; hero
                       headline, support line and action visible at 390×844.
                     • Contrast: lamp/soot 15.9:1, brass/soot 8.2:1, placeholder 4.7:1.
                       Reduced motion: photo shown lit, no strike, no flicker. Radios are native
                       inputs with a visible focus ring on the facet.
                     Skeletons (all differ): full-bleed type-over · staggered statement + bleed ·
                     type alone · centred annotated plate · tool + live preview · ruled ledger ·
                     labelled full-bleed band · image + form · giant wordmark.
                     Native material as structure: hammer facets → the device; flame-only light
                     → page ground and image masks; graver monoline → wordmark; the 38 × 13 mm
                     base → a millimetre-true engraving preview.
Reference gaps:      Against Aman, Leica, Bang & Olufsen (Aesop showed a bot wall):
                     1. Image scale below the fold: theirs stay photographic all the way down;
                        mine dropped to a 440 px plate and ran ~2.5 screens of text with no
                        photo → sections reordered so photo and type alternate, plate enlarged
                        to 600 px, and a full-bleed finishes band added before the order.
                     2. Variants as objects: Leica and B&O show every variant; my finishes were
                        words → generated the three finishes under the same single flame and
                        labelled each lighter in place.
                     3. Hero CTA tone: Aman's Reserve is quiet and neutral; my flame-blue button
                        was the one cold, "SaaS" note in a warm image → lamp-coloured button,
                        no UI blue anywhere.
Removed accessory:   The "Strike again" replay button. It crowded the hand on mobile, and the
                     strike plays once on load, which is the moment. Page is better without it.
Human must supply:   Real photographs of a real case (the generated lighter is Zippo-shaped
                     and its chimney reads as a petrol insert, not a butane jet); the finishes
                     shot is lit more evenly than the one-flame rule allows. A real workshop,
                     address, prices, lead time, blow count, flint life, flame range, repair
                     terms. Verification of how the kiribi custom is described. A drawn
                     wordmark from a real engraver.
```

---

```
CLARITY PASS (after stranger test, 4/5)
Stranger said:       "A handmade brass lighter from Japan, for collectors. The headline never
                     says 'lighter'; the photo does. 'kiribi' means nothing. 'Reserve' made me
                     unsure whether I can actually buy it; 'soft-flame' is unclear. Made to
                     order and ¥168,000 was a shock in tiny grey text."
First screen:        H1 "Hammered from one sheet of brass." → "A brass lighter, hammered by hand."
                     (category in the headline; "one flat sheet" moved to the support line, now
                     20–22 px in full lamp colour, no jargon: "soft-flame" and "iron stakes"
                     removed from the hero).
                     Nav lockup: wordmark + "Hand-hammered lighters" descriptor (desktop and 390).
                     CTA "Reserve a Nº 1" → "Order a Nº 1" (nav "Order", section #order); the
                     order copy now says exactly when you pay (a payment link the day we start).
                     Price and lead time beside the button at 20 px / 17 px in lamp, not 14 px
                     brass: "¥168,000 (about US$1,120) / Made for you, ships in six weeks".
                     Hero size trimmed to 74 px so the longer line clears the hand.
Jargon, explained    soft flame (ordinary yellow flame, not a torch jet) · butane (lighter gas)
on first use:        · iron stakes (small shaped anvils) · Edo → old Tokyo · kiribi ("struck
                     fire", where the name comes from) · chimney, wheel, flint described by what
                     they do · ferrocerium, knurled, five-knuckle removed · graver (a steel
                     engraving point) · triple-refined (the cleanest grade) · niiro (copper-salt
                     bath that turns brass deep brown) replaces "rokushō".
Kept:                Strike-on-load, flame-only photography, facet wordmark, and the dark ground.
Checks:              slop-check 0 tells; 1440 and 390 first screens show what it is (lighter),
                     who it's for, the action, price and lead time without scrolling.
```

---

```
DIRECTOR PASS (7/10 → target 9)
Object:              New product shape, regenerated across the set: a pebble-shaped case (oval
                     section, domed lid) with the lid joined by a visible barrel hinge — no
                     Zippo silhouette, no detached lid. Hero is the lighter alone in its own
                     flame (no hand), ~70% of frame height; finishes and closing candle shot
                     regenerated from the hero as reference; new "in the box" shot (paulownia
                     box, spare flint in a vial, cloth) replaces the care table. Old annotated
                     flame plate (Zippo-shaped) cut: the new hero already shows the mechanism,
                     so the diagram no longer earned its place.
Type:                H1 110 px / 0.95 / −0.01 em, wdth 104, set in three lines so it clears the
                     lid ("A brass lighter, / hammered / by hand."); 44 px on mobile. Nav 14 px
                     at 72% opacity.
Hero form:           Not headline + paragraph + button + grey fact line: the headline sits top,
                     and the deal is a single object label at the foot (name and price on one
                     20 px row, one sentence with lead time, then "Order a Nº 1").
Rhythm:              Two axes for the whole page: column 1 (headings, images) and column 7
                     (reading text, controls). No centred or column-2/6 sections. Sections
                     share one 160 px gap; image bands sit 96 px below text because their own
                     tops are dark. Finish labels 14 px desktop / 13 px mobile.
Levers not pulled:   no giant footer wordmark (the page ends on the candle and a quiet
                     footer; the mark appears large-ish only where it is native, stamped on
                     the base in the engraving preview); no hairline spec table (care is the
                     note that comes in the box, in prose); no annotated diagram; no hand
                     photograph; headings vary (a "why", an instruction, a noun phrase, an
                     unheaded story) without terminal full stops.
Protected:           H.T. engraving preview (now an oval base with initials + maker's mark),
                     the flint-ritual story, the copy voice.
Checks:              slop-check 0 tells; no horizontal scroll at 320/360/390/1440; no errors.
Still weak:          generated imagery is still slightly too clean (box shot most of all);
                     the finishes trio is lit more evenly than the one-flame rule.
```
