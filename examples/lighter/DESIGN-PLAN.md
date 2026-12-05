# DESIGN PLAN — Pell No. 4

```
DESIGN PLAN
Subject:            A pocket lighter made of solid sterling silver. Brand: Pell, a four-person
                    silversmith's workshop at 61 Arundel Street, Sheffield (assumed). One product:
                    the No. 4, a soft-flame flint lighter. Open the lid and it lights itself;
                    close it and the lid rings. Three finishes, £1,460–£1,780, made to order (assumed).
                    Mark: a plain lowercase "pell" set in Caslon, the way a sponsor's punch reads (assumed).
Audience & job:     People who already own one good object (a watch, a pen) and are buying a
                    lighter as a keepsake or gift, browsing slowly in the evening, usually on a
                    phone. Single verb: ORDER.
Proof available:    None. No press, no reviews, no customers. So no proof section. The only
                    "proof" is the object, its hallmark (a legal UK fact), and the workshop.
Voice:              Quiet, exact, a little dry. Anti-adjective: opulent.
Desire:             Hush and want, the feeling of a lit room going dark except for one flame.
                    Moment of desire: the hero photograph of the open No. 4 standing on dark
                    walnut, its own flame the only light, the silver catching it.
Native material:    flint wheel · ferrocerium flint · chimney · soft flame vs. jet flame · butane ·
                    hinge and lid "cling" · 925 sterling · hallmark (sponsor's mark, fineness mark,
                    Sheffield rose, date letter) · Assay Office · engine-turning (barleycorn) ·
                    planishing hammer · jeweller's bench with leather skin · tuning fork ·
                    Stephenson Blake (the Sheffield type foundry that cast Caslon and the Victorian
                    grotesques) · tarnish · rouge · lamp-black
Signature move:     The photograph: every image on the page is lit by a single small flame, low and
                    to the left (the No. 4's own when the lid is open), so the product is literally
                    the light source of its own website.
Hero composition:   Full-bleed image with type over it. The photograph is the move; the headline sits
                    small-to-medium in the dark left third where the flame light falls off.
References:         Leica (one object, one line, one action; let the product talk) ·
                    Aesop (quiet small type, products photographed in one consistent light) ·
                    Climeworks (one full-bleed photograph and a literal line; nothing competing).
Type:               Libre Caslon Display for display: Caslon was cast in Sheffield by Stephenson
                    Blake, so the serif is native, not the lazy "serif = luxury" mapping. 400 only,
                    hero clamp(2.75rem → 6rem), tracking −0.01em (serif needs less), leading 1.0.
                    Libre Caslon Text for body (17–18 px / 1.55, 60ch).
                    Bricolage Grotesque for UI, prices, specs (14–15 px, 400/500), a grotesque in the
                    Victorian English tradition Stephenson Blake also cast. Sentence case; caps only for
                    the hallmark captions, which really are struck in caps.
Color:              --lampblack oklch(0.15 0.008 60)  page ground; a dark room, warm, not #000
                    --soot       oklch(0.19 0.009 60)  raised surface (order panel)
                    --sterling   oklch(0.92 0.006 240) text: cool silver, not white
                    --tarnish    oklch(0.72 0.014 75)  secondary text, ≥ 7:1 on lampblack
                    --scratch    oklch(0.30 0.010 60)  1 px hairlines
                    --flame      oklch(0.80 0.14 72)   the one accent: primary button, focus, selection
                    Dark because the subject is a flame; it only reads in the dark. One ground, no
                    light/dark alternation.
Layout:             12 col, 24 px gutter, 64 px desktop margin, 1320 max. Left-aligned. Air, not density:
                    slow, evening readers. Break the grid once: the hallmark strip runs larger than
                    the column, cropped at the right edge.

                    ┌──────────────────────────────────────────────────────────────┐
                    │ pell          The No. 4  Finishes  Workshop  Care   [Order] │
                    │                                                              │
                    │                                         ▓▓▓  flame          │
                    │                                        ┌──┐ lid open         │
                    │  The lid closes                        │  │ No. 4 on walnut  │
                    │  on an A.                              │  │                  │
                    │  support line (2 lines)                └──┘                  │
                    │  [Order the No. 4 · £1,460]  Hear it close                   │
                    └──────────────────────────────────────────────────────────────┘
Sections:           1 Hero: full-bleed photo, type over
                    2 The note: portrait photo, text, sound control (4/7 split, image left)
                    3 The flame: full-bleed macro, one caption
                    4 The marks: drawn hallmark strip, four captions (breaks the grid)
                    5 Finishes: one photo above a three-row price list
                    6 Workshop: wide photo, offset paragraph overlapping below
                    7 Particulars: dense two-column spec list, small type
                    8 Order: restated offer, price, button
                    Footer: address, legal entity, concept note
Shape & depth:      0 px radius everywhere (silver is cut, not moulded). No shadows. Depth from the
                    photographs' own falloff and 1 px --scratch hairlines.
Imagery:            Level 1 (the product) via generated art-directed photographs, plus an honest SVG
                    drawing of the hallmark (level 6) because image models garble letters.
                    Shared brief for the set:
                      light  — one small warm flame, low and to the left, nothing else; deep falloff
                      grade  — warm lamp-black shadows, neutral-cool silver highlights, no teal/orange
                      lens   — 100 mm macro feel at f/5.6, close, moderate depth of field, no bokeh balls
                      texture— fine film grain, fingerprints and micro-scratches on silver, real wood grain
                      product— rectangular sterling silver lighter ~58×36×12 mm, softly rounded vertical
                               edges, hinged flat lid at the top opening to the side, small round
                               chimney and knurled flint wheel under the lid, soft yellow flame ~2 cm
                               with a small blue base. No logos, no text.
                    Set: hero (16:9), lid closing under thumb (3:4), flame macro (16:9),
                    three finishes side by side (16:9), silversmith's hands at the bench (4:3, mood, labelled).
Motion:             One orchestrated moment: the strike. On load the hero photograph starts near black,
                    then a short two-step flicker brings it up to full exposure (~900 ms), headline
                    follows (500 ms, ease-out). Afterwards a barely perceptible flame flicker on the hero only.
                    Feedback: hover 160 ms (one property), the "Hear it close" control plays a synthesized
                    440 Hz lid note via Web Audio. Reduced motion: no strike, no flicker.
Copy:               Headline: "The lid closes on an A."
                    Support: "Open it and the No. 4 lights itself. Close it and the sterling lid rings.
                    Folded from silver and hallmarked in Sheffield."
                    CTA: "Order the No. 4" (next screen: Order the No. 4)
Defaults rejected:  1. Gold-on-black "luxury" palette with gold gradients → silver text on lamp-black,
                       lit by a flame-coloured accent used only where fire would be.
                    2. Playfair/Cormorant serif "because luxury" → Caslon, because Sheffield cast it.
                    3. Centered hero, product floating on a gradient, "Ignite your legacy" → full-bleed
                       photo lit by the product itself, left-aligned headline about a sound.
                    4. Feature icon grid (windproof / refillable / lifetime) → one drawn hallmark,
                       which is the real, legal guarantee of what the object is.
                    5. Testimonials and "as seen in" press logos → none; there is no real proof.
```

Build note: the first hero generation came back as a Zippo-style windproof lighter (perforated
chimney, wick). Rejected as off-product and swappable. The accepted render has a satin (brushed)
sterling finish rather than high polish; the copy and the "Plain" finish description were written to
match it. The thumb shot was regenerated once for low-key light; that version had malformed fingers,
so the first, anatomically clean take was used and graded down in post (darker, warmer, falloff
from the left, grain) to match the set's one-flame light.

```
CRITIQUE
Slop Index:          2 (hero: 0)
                     +1 Generated images with AI tells: the workshop image has an oversized
                        "lid blank" and an odd triangular steel stake; the hero silver is a little
                        too clean for documentary realism. Kept because they are labelled as
                        illustrations and the client asked for art-directed imagery; real
                        photography replaces them.
                     +1 "Tasteful palette by reflex" (near-black, one accent, 0 radius, small
                        grotesk labels): partial match. Justified by the brief's subject: the
                        signature move is "the flame is the only light," which only reads on dark,
                        and the accent is the flame's own colour, used only on the action, focus
                        and selection.
                     Considered, not counted: "headline left, object right." The hero is one
                        full-bleed photograph; the lighter sits right because the type needs the
                        dark side of the room. No split columns, no control strip.
Screenshot moment:   The hero: the open No. 4 standing on walnut, its own flame the only light in
                     the room, beside "The lid closes on an A." Runner-up: the flame macro.
Tests failed/fixed:  Round 1
                     - 390 px: headline broke "The lid / closes on an A." → explicit meaning break.
                     - Hero price line inherited the 24 px support size → back to 14 px UI size.
                     - Nav "Order" also used the flame accent (two accents in one viewport) →
                       silver with a hairline underline; the button owns the flame.
                     - Seams: generated images are RGB ≈ 0 black, page is warm lamp-black, so the
                       full-bleed flame and the hero bottom showed hard edges → masked fades
                       (light falloff, not decoration).
                     - Hallmarks were centred inconsistently and filled like UI badges → drawn as
                       outlines at their true proportions, left-aligned to their captions.
                     - Workshop text block carved a notch out of the photo → clean diagonal stagger.
                     - Mobile finish prices fell below their descriptions → pinned to the name row.
                     Round 2
                     - Mobile hero inherited 88 px section padding, pushing the photo down and
                       leaving a band under the nav → hero padding removed.
                     - Hallmarks read as icons at 130 px → scaled to 190 px (break-the-grid moment).
                     - Tap targets: logo 34 px, nav Order 42 px, footer links 17 px → all ≥ 44 px.
                     Round 3: clean. No horizontal scroll at 390, 360 or 320 px.
                     Other tests:
                     - Swap: the headline is about this lid's tuned note; the marks are a Sheffield
                       legal fact; Caslon is a Sheffield face. A Dupont logo would not fit.
                     - Thumbnail: one flame in a black field; recognisable at 300 px.
                     - Squint: each viewport has one bright thing (flame, thumb, marks, finishes).
                     - Default: no gold, no centred hero, no icon grid, no testimonials, plus
                       audio as content (lid vs. fork).
                     - Native material as structure: the hallmark strip is a section; the 440 Hz
                       fork is the interaction; Stephenson Blake's Caslon and grotesque set the type;
                       one-flame light is the art direction.
                     - Skeletons: photo with type over / photo-text split / full-bleed caption /
                       drawn marks row / header-photo-list / staggered photo-text / dense spec
                       grid / text-plus-form. Only two of eight are left-right splits.
                     - Read-aloud: no banned phrases, no arrows, no middle-dot strings.
                     - Accessibility: tarnish text ≈ 7:1, button ≈ 9:1; native controls; flame
                       focus ring; reduced motion removes the strike; one h1, ordered headings.
                     - Reference (Leica, Aesop): comparable restraint; weaker on image resolution
                       (1280 px source shown full-bleed at 1440 px) and material realism.
Removed accessory:   The continuous flame flicker on the hero after the strike. It added a second
                     motion idea, repainted a full-bleed filter every frame, and the page was no
                     worse without it. The one-time strike stays.
Human must supply:   Real photography of the real product (same brief: one flame, low left,
                     100 mm); a recording of the actual lid closing to replace the synthesised
                     note; the real sponsor's mark and date letter artwork; verified prices,
                     lead time, fuel/flint figures and annual output (all concept data now);
                     the brand's wordmark if it isn't plain Caslon.
```
