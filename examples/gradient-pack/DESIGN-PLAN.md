# DESIGN PLAN — Falloff (gradient pack)

```
DESIGN PLAN
Subject:            Falloff, a downloadable pack of 48 gradient fields for designers (assumed name, count,
                    price, studio). Each field is mixed in OKLab, eased between stops, and dithered with
                    blue noise so it doesn't band on export. Ships as 16-bit PNG (7680 × 4320, sRGB and
                    Display P3), SVG, CSS, a Figma library and an .ase swatch file (all assumed).
                    Four sets of 12, named after light sources: Sodium, Tungsten, Daylight, Blue Hour (assumed).
                    Made by a two-person studio, Ostrander & Lund, Rotterdam (assumed).
Audience & job:     Visual and brand designers who have been burned by muddy midpoints and banded
                    exports, arriving from a link or a post, deciding in a minute whether this is better
                    than the free gradient they could make themselves. Single verb: BUY (download).
Proof available:    None. No customers, quotes, or download counts exist, so no proof section.
                    The proof is the product itself, rendered live in the browser at full fidelity,
                    plus a live side-by-side of how the same stops band and go grey when mixed badly.
Voice:              exact, sensory, dry.  Anti-adjective: dreamy.
Desire:             Envy, in three seconds: "I want that colour on my next poster." The moment of
                    desire is the hero: one gradient flooding the whole first screen at full fidelity,
                    with grain you can't see but smoothness you can, and its stop rail drawn across it.
Native material:    colour stops and the stop rail of a gradient editor · interpolation space (sRGB vs
                    OKLab, the grey dead zone) · easing between stops · banding and 8-bit steps ·
                    dither / blue noise · the viewing booth (ISO 3664, Munsell N8/N9 neutral surround) ·
                    print proofs and colour bars · light sources and their colour (sodium lamps,
                    tungsten bulbs, overcast daylight, blue hour) · Kelvin · the swatch fan deck ·
                    hex and oklch() strings · file formats (PNG-16, P3, .ase) · insider words: stops,
                    midpoint, banding, dither, falloff, gamut, P3.
Signature move:     Product as hero, set as a specimen: every gradient is shown the way a type foundry
                    shows a typeface, huge and live, with its anatomy (stops, positions, oklch values)
                    drawn on it as a stop rail.
Through-line:       Hero: one field full-bleed, live canvas, stop rail across it, specimen label.
                    Index: all 48 shown as a full-bleed wall of tall bars (a fan deck seen edge-on),
                      each a live specimen; picking one re-sets the whole page.
                    In real light: the photographs are blank white objects; the chosen gradient is
                      applied live onto them, so the specimen follows you into use.
                    The method: the same stop rail run three ways (sRGB, OKLab, OKLab + dither) to
                      show the grey dead zone and the banding, live.
                    Buy: the price table is laid on stop-rail positions; footer ends on the rail of
                      the whole pack.
Identity:           Wordmark: "falloff" drawn as SVG paths from Mona Sans, each letter one weight
                    lighter than the last (Black → ExtraLight), a literal falloff. Favicon: the "f"
                    at Black weight. Owned device: the stop rail, a 1 px hairline with small
                    square stop markers and their positions; it appears in the hero, every index
                    bar on hover/active, the method demo, the price table and the footer, always
                    meaning "these are the stops". Image rule: every photograph is a blank white
                    object in the same north-window daylight, shot straight on; the colour is never
                    in the photo, it's applied live in the browser so the light on the object is the
                    light on the gradient.
Hero composition:   Full-bleed image with type over it, where the "image" is the live product. A gradient
                    pack's product is a field of colour; anything smaller than the viewport
                    misrepresents it.
References:         Klim Type Foundry (klim.co.nz): present the product as a specimen, huge, named,
                      with its anatomy. Teenage Engineering: one object language, dense index as
                      confidence. Wise / Muuto (colour field): flood a whole section with one colour
                      and let it carry recall.
Type:               Mona Sans (variable, wdth 75–125, wght 200–900) for everything: display at
                    wdth 112 / wght 480, 96 px desktop / 44 px mobile, tracking −0.035 em, line-height
                    0.94; body 17 px / 1.5, wght 420. Fragment Mono only for real values (oklch(),
                    hex, CSS), never for labels. No serif: the subject's native type is the
                    swatch book and the software UI, both grotesk.
Color:              --booth   #E6E6E4  oklch(0.92 0 0)  page ground; N9 viewing-booth neutral,
                              deliberately un-tinted so it never biases the colour being judged.
                    --booth-2 #D9D9D7  surface for tables / photos' mat
                    --ink     #141414  text, buttons
                    --graphite #545452 secondary text (7:1 on booth)
                    --rule    rgba(20,20,20,.14) hairlines
                    Accent: none in the chrome. The only colour on the page is the product.
                    The buy button is ink; the active gradient is the only saturated thing.
Layout:             12-col, 32 px gutter, 64 px margins desktop / 20 px mobile, max 1376. Left-aligned.
                    Density: medium-high (designers scan), with one quiet breath before the buy.

                    ┌──────────────────────────────────────────────────────────────┐
                    │ falloff        Index  In use  Method  Licence    [Buy — $39] │
                    │                                                              │
                    │   (live gradient field, full bleed, No. 07 Sodium)           │
                    │                                                              │
                    │ ■────────────■──────────────────■────────────────────■ rail  │
                    │ 0            31                 68                   100     │
                    │ Gradients that                          No. 07  Sodium       │
                    │ survive the export.                     oklch stops ×4       │
                    │ support line ……         [Buy the pack — $39]                 │
                    └──────────────────────────────────────────────────────────────┘
Sections:           1 Hero: full-bleed live specimen.
                    2 Index: edge-on bar wall (48 tall bars, full bleed) + set captions.
                    3 In real light: asymmetric photo trio, live colour applied.
                    4 Method: three stacked comparison strips + short prose column.
                    5 In the file: file ledger + live CSS snippet.
                    6 Licence & buy: two-row table on rail positions.
                    7 Footer: large wordmark + pack rail + entity.
Shape & depth:      0 px on all colour (fields, bars, photos: they're prints and screens, cropped
                    square). 2 px on buttons and inputs. No shadows; depth from hairlines and tone.
Imagery:            Level 1 (the real product, live) everywhere colour appears. Level 2-ish
                    photographs (generated) of blank white objects as carriers only:
                    a 50 × 70 cm poster pinned to a plaster wall; a phone face-up on a linen desk
                    with a blank white screen; a white rigid box with lid. Brief: straight-on,
                    35–50 mm equivalent, north-window daylight from camera left, soft long falloff
                    across the surface, matte paper, neutral grade, fine grain, no text, no colour
                    on the objects. Gradient composited live with mix-blend-mode: multiply and a
                    homography (matrix3d) onto the blank face.
Motion:             One orchestrated moment: choosing a gradient (in the hero rail or the index)
                    cross-fades the hero field (600 ms, ease-out) and re-colours the photographs.
                    Feedback: hovers 160 ms, one property. Reduced motion: instant swap.
Copy:               H1: "Gradients that survive the export."
                    Support: "48 fields mixed in OKLab, eased between stops and dithered, so the
                    8K PNG looks like the Figma file. CSS, SVG, P3 and print."
                    CTA: "Buy the pack — $39" → checkout titled "Buy the pack".
Defaults rejected:  1. A grid of rounded gradient squares → a full-bleed edge-on wall of tall bars
                       (fan deck), each a live specimen with its rail.
                    2. Mesh/aurora blob hero with a 3D chrome shape → one flat, art-directed field
                       treated as a type specimen, with its stop data on it.
                    3. Cream + light serif + terracotta, or dark + neon → un-tinted N9 viewing-booth
                       grey and ink, no chrome accent, so the product is the only colour.
                    4. Testimonials and "10,000+ designers" → no proof section; a live banding demo.
                    5. Photo mockups with the gradient baked in → blank objects with the live
                       gradient composited, so mockups follow your pick.
```

Plan notes made during build: the plan said "mixed in OKLab"; the build mixes in OKLCH (shortest hue arc,
falling back to OKLab for near-neutral stops), because OKLab still greys out complementary pairs. The hero
composition changed from "type over a full-bleed field" to "field above, label band below" after the
contrast audit (see critique).

---

```
CRITIQUE
Slop Index:          Hero 0. Page 2, both justified:
                     1. Spec readouts under most visuals (stop rail labels, photo captions, chip caption).
                        For a gradient pack the stops and the number ARE the product information, and
                        the captions are names and sizes, not "label over a big number".
                     2. Neutral ground + ink + 0 px radius + small grotesk labels resembles the
                        "tasteful" reflex palette. Here the grey is an un-tinted N9 viewing-booth
                        surround chosen so nothing biases the colour being judged, with no accent.
                     Considered and not counted: "abstract gradient wallpaper as hero". The brief
                     says the gradient IS the product; it's shown as a specimen with its stop rail,
                     number, name and interpolation data, never as decoration behind copy.
                     Mono appears only on real values (oklch(), hex, CSS), never on labels.
Screenshot moment:   The index wall: 48 live gradients edge-on like a fan deck, four sets of
                     light. Second: the blank poster on plaster taking whatever colour you pick.
Tests failed/fixed:  - Accessibility (§16.11): a scripted worst-case contrast audit across all 48
                       gradients failed small text on colour for up to 16/48 picks and the 88 px
                       headline for 10/48, including the default. Fixed structurally: no text on
                       product colour anywhere. The hero became a paint chip (field above, label
                       band below), and the buy section shows a live chip beside the table instead
                       of a full-bleed field with text over it.
                     - Identity: the wordmark rendered blank (symbol and outer SVG viewBox mismatch). Fixed.
                     - 390 px test: "strips on the right" copy on a stacked layout, "8-bit" breaking
                       at the hyphen, button prices hidden by a broad selector, a cramped 3-col
                       file ledger. All fixed; no horizontal scroll at 360, 390, 1024 and 2560.
                     - Skeleton test: four sections shared "heading left, content right". Files and
                       In-use heads are now stacked; buy is table and chip; Q&A is three columns.
                     - slop-check: "accent fragment" subheads in the method demos. Rewritten; now 0.
                     - Real-content test: longest names ("Lamp on Snow", "Midnight Pool") and all
                       48 picks through hero, photos, chip, CSS; keyboard arrows on the wall; no
                       console errors.
Reference gaps:      Compared with Klim, Grilli Type (foundries selling design assets to designers)
                     and Paper (R7):
                     1. Below the fold the product disappeared (Klim and Grilli keep the product at
                        full scale all the way down). Fix: colour returns at the wall, photos,
                        method strips, a 4:5 live chip at the point of purchase, and the footer
                        colour bar.
                     2. Timid image crops (Klim's fonts-in-use are tight): the poster filled ~30% of
                        its frame. Recropped to 4:5 (poster ~60%) and the sleeve to 3:2.
                     3. Flat mid-page type scale (Grilli sets names at specimen scale): the readout
                        name is now 56 px wdth 108, the buy headline 104 px, and the wordmark runs
                        full-width in the footer.
Removed accessory:   The "One ZIP, personal or studio licence" line under the hero button (it
                     repeated the licence table). Earlier: a second 48-swatch rail on the buy
                     section that duplicated the footer's.
Human must supply:   The real pack (files, counts, formats, sizes), real studio name, prices and
                     licence text, a checkout, real photography to replace the three generated
                     stand-ins (labelled on the page), any real proof, and verification of the
                     "took us a winter" line.
```

---

```
CLARITY PASS (after stranger test, 3/5)
Stranger said:       "Probably gradient files for designers… confusing: the oklch(0.95 0.08 95)
                     codes, OKLCH, dithered, P3, 'No. 06 Low Pressure', 'Sodium, radial, 5 stops'.
                     'falloff' means nothing. The big orange block looks like a loading image."
First screen now:    - Nav lockup reads "falloff | Gradient pack" (descriptor beside the abstract name).
                     - H1: "48 gradient backgrounds that stay smooth." Category, count and benefit
                       in the headline.
                     - Support (21 px): "For designers. No visible steps and no muddy grey middles,
                       from a phone wallpaper to an 8K print. PNG, SVG, CSS and Figma files."
                     - CTA "Buy all 48 — $39" plus "One payment. Instant download."
                     - The field reads as product, not a loading image: a booth tab on it says
                       "No. 06 of 48 / Low Pressure" with prev/next, and directly under it a strip
                       of all 48 gradients (live, clickable, current one ringed), captioned
                       "The whole pack, 48 gradients. Click any one to see it full size above."
                     - Removed from the first screen: the oklch() stop labels, OKLCH, dithered, P3,
                       "radial, 5 stops". The specimen idea survives as the tab and pack strip;
                       the stop rail continues below the fold (index sets, buy chip, footer).
Below the fold:      Every term explained in plain words the first time: sRGB ("the standard colour
                     model for screens"), OKLCH ("built around how eyes see"), 8-bit ("256 shades
                     per colour"), banding ("stripes"), dithering ("a fine, invisible grain"),
                     16-bit ("65,536 shades"), Display P3 ("the wider colour of recent Apple
                     screens"), CMYK ("printing inks"), .ase/.swatches (Adobe/Procreate). "Field"
                     replaced by "gradient"; set names explained (Sodium = street-lamp orange, etc.);
                     readouts say "a glow spreading from the top right, through 5 colours" instead
                     of "Radial, 5 stops"; demo buttons say "Show the stripes (contrast ×8)".
Checks:              slop-check 0 tells; no horizontal scroll at 360/390; no console errors;
                     mobile first screen shows headline, support, CTA and price.
```

---

```
DIRECTOR PASS (7/10 → target 9)
Fix 1, proof near the top: a 120 px split strip sits directly under the 48-swatch row:
                     "A typical export / the middle turns muddy grey" (sRGB, undithered) above
                     "Falloff / colour all the way across" (OKLCH, dithered), same two colours,
                     with a link down to the full stripe test. Visible in the first 900 px.
Fix 2, type on the field: the headline is set on the gradient itself (−0.03 em, 0.95 leading,
                     78 px desktop / 40 px mobile). Ink is chosen per pick by worst-case contrast
                     over the headline's own box; it moves top/bottom only if needed. The default
                     became No. 01 Night Shift (white at 9.6:1 desktop, 10.9:1 mobile).
                     Low Pressure failed at 2.0:1. The CTA now sits at ~540 px (1440 × 900);
                     the grey fact line is gone. Mobile: headline, support, "Buy all 48 $39"
                     above the fold. The pager tab moves to the corner opposite the headline.
Fix 3, real use: poster, phone and record sleeve removed. Now: a presentation slide in a deck
                     app (HTML, live), a sign-in screen with the gradient as its background (HTML,
                     live), and a printer's linen tester on an 8K print (one generated photo of
                     blank paper; the print is composited live and the lens shows a ×4 magnified
                     render). The print shifts so the loupe sits on the steepest change in
                     lightness, where steps would show.
House-style breaks:  giant footer wordmark removed; the page ends on the buy table and live
                     chip, then a quiet footer with the 48-swatch rail. Index header has no side
                     paragraph (set notes moved under each set); "In use" is a headline over a
                     composed grid. Headlines vary: "All 48, in four sets named for the light",
                     "On a screen, on a slide, under a loupe", "What's in the ZIP?". ZIP contents
                     became the unzipped folder view (live file thumbnails and real filenames);
                     only pricing stays a table. Q&A moved before buying.
Protected:           pager + 48-swatch strip; the "No grey middle" sRGB vs OKLCH demo.
Checks:              slop-check 0 tells; no console errors; no horizontal scroll at 390.
Remaining:           5 of 48 picks (Ring Road, Low Pressure, Filament, Exit Sign, Stage Left)
                     still give the headline < 3:1 somewhere in its box on desktop, and a few give
                     the slide title the same problem. The loupe photo is generated.
```
