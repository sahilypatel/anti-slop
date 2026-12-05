# Sanna: design plan

Brief (verbatim): "make me a interactive mini cafe website"

Everything about the café is invented for this concept and marked *(assumed)*. The page says so in the footer and on the order token.

## Interpreting "mini" and "interactive"

- **Mini = a tiny café, so a tiny menu and a tiny site.** Sanna (ಸಣ್ಣ, Kannada for "small") is a coffee window six feet wide, standing room only, with six things on the menu. A small place has a queue at 8 a.m. and no room to wait inside, so ordering ahead is a genuinely useful thing for the site to do. The site is mini too: five sections, about 500 words.
- **Interactive = doing what a filter-coffee customer actually does at the counter.** In Bengaluru you tell the server how you take it: *strong* or *light*, *less sugar* or *without*, and often *by-two* (one coffee split into two tumblers to share). You pay, you get a printed token, and you show it at the window. The page lets you do exactly that, on the cup itself. That's the useful part. The delight is watching the coffee on the counter darken when you ask for it strong.

```
DESIGN PLAN
Subject:            Sanna (assumed), a standing-only filter-coffee window on 8th Cross,
                    Malleswaram, Bengaluru. 1.8 m of counter, one brass-and-steel filter
                    rack, six things on the menu. Open 6:30–11:30 and 4:00–8:30, shut
                    Tuesdays (assumed). Filter coffee ₹36, by-two ₹36 (assumed).
Audience & job:     Neighbours and office-goers walking to Malleswaram 18th Cross metro
                    at 7:45 a.m., phone in hand, who don't want to stand in the queue.
                    Also first-timers who don't know what "by-two" or "strong" means here.
                    Single verb: ORDER (set your coffee, take a token, collect it).
Proof available:    None. It's an invented café. No reviews, ratings, press or counts.
                    No proof section. The token and footer say it's a concept.
Voice:              Plain, quick, neighbourly. Anti-adjective: precious (no third-wave
                    tasting-note poetry, no "artisanal").
Desire:             Thirst, the 7 a.m. kind. Moment of desire: looking straight down into
                    a steel tumbler of frothy kaapi on black granite in low sun, and it
                    deepens to a darker brown as you choose "Strong".
Native material:    steel tumbler and davara (the cup and its wide bowl); two-tier steel
                    coffee filter; decoction (the dark concentrate that drips overnight
                    and through the morning); chicory; the "pull" (pouring between tumbler
                    and davara from arm's height to cool and froth it); by-two; printed
                    paper token with a number; black granite counter; bilingual shop sign
                    (Kannada above English); marigold strings over shop shutters; Iyengar
                    bakery bites (khara bun, benne biscuit); Maddur vade; Cross and Main
                    street grid of Malleswaram.
Signature move:     The live demo: the cup is the order form. You set strength, sugar and
                    by-two on a steel tumbler seen from above, the coffee on the counter
                    changes to match, and you leave with a printed token.
Through-line:       1 Hero (the counter): the live tumbler plus the token slip you fill in.
                    2 Strength: the three strengths as three tumbler rings, side by side,
                      with the ratio. Tapping one sets your order. Same object, quiet.
                    3 Menu: an index of six things; each drink carries its ring (its
                      colour from above). "Add to token" puts bites on the same slip.
                    4 Decoction: one photograph and a short paragraph. The idea rests here.
                    5 Window (visit): a drawn street map where the café is the ring, and
                      the token returns: "Show this number at the window."
Identity:           Wordmark: a bilingual sign lockup, Kannada ಸಣ್ಣ set larger than the
                    English SANNA (as Bengaluru shop boards are lettered), converted to SVG
                    paths from Anek Kannada, plus the device. Device: the RING, two offset
                    circles, the tumbler sitting in its davara seen from above; its fill
                    is always "what is in this cup". Appears in the wordmark, favicon,
                    strength choices, menu markers, the token stamp, the map pin.
                    Image rule: everything is shot on the same black granite counter in
                    the low 7 a.m. sun coming from the street on the left.
Hero composition:   Stacked: headline and support line above, then a full-width "counter"
                    band (photograph) with the tumbler on the left and the paper token
                    slip lying on the counter on the right. Chosen because the product is
                    an interaction that needs room, and a counter is where ordering happens.
References:         Cal.com (a working booking widget is the hero; the interface is the
                    pitch). Graza (food photography and a loud, specific product voice).
                    Noma (hospitality restraint; the place speaks, the UI stays small).
Type:               One family, two voices: Anek Kannada (Ek Type, Mumbai). It carries
                    Kannada and Latin, like the shop signs, and has a width axis.
                    Display: Anek wdth 80 (condensed, sign-painter proportions), wght 600,
                    hero clamp(2.6rem, 1.4rem + 4.2vw, 6.25rem), tracking −0.02em,
                    line-height 0.95. Body: Anek wdth 100, wght 400, 17–18 px, 1.5.
                    Labels: wdth 100 wght 600, sentence case. No mono.
                    Why bold display: food is a loud-voice category and shop boards here
                    are painted heavy; 600 not 800, to stay readable.
Color:              --granite  oklch(0.18 0.008 60)  #191614  counter; hero + window ground
                    --steel    oklch(0.955 0.004 230) #EEF0F1 page base (stainless counter
                               and tumbler; a cool base where cafés reflexively go cream)
                    --decoction oklch(0.24 0.035 45) #2D1C14 ink
                    --kaapi    #A8744A  milky coffee mid-tone (ring fills only)
                    --froth    #E8D7C0  the foam (ring fills only)
                    --marigold oklch(0.79 0.155 72) #F0AA3C the one accent: primary
                               button and the token stamp. From the strings over shutters.
                    Background: steel, with one switch to granite for the counter band
                    and one return for the window/footer.
Layout:             12 col, 24 px gutters, 72 px desktop margins, 1296 max. Left-aligned.
                    Desktop hero (1440 × 900):
                    ┌───────────────────────────────────────────────────────────┐
                    │ [ring ಸಣ್ಣ SANNA] filter coffee window   Menu Window [Order]│
                    │ Filter coffee from a window          support line, 2 lines │
                    │ on 8th Cross.                                              │
                    ├───────────────── granite counter photo ───────────────────┤
                    │      ◎ tumbler (live)                ┌ token slip ─────┐   │
                    │   strength/sugar choices on          │ strength ○○●    │   │
                    │   the slip, not around the cup       │ sugar  by-two   │   │
                    │                                      │ [Print token ₹36]│  │
                    └───────────────────────────────────────────────────────────┘
                    Mobile: headline, support, then the cup (square crop) with the
                    choices below; a sticky bottom bar carries "Print token ₹36".
Sections:           Hero: counter, live cup · Strength: three rings, row · Menu: priced
                    index list · Decoction: photo, paragraph · Window: map, hours ·
                    Footer: address, concept note.
Shape & depth:      Paper and photos 0 px; choices and buttons pill (round like the
                    rim). Depth from the photograph's own light; one physical shadow
                    under the paper token. 1 px hairlines at ~10% contrast.
Imagery:            Generated, labelled "illustrative" (level 1–3 of §9 faked, so honest
                    labelling). No people. Brief for all: overhead or near-overhead, 50 mm
                    feel, black granite with pale flecks, low raking sun from the left
                    at 7 a.m., hard short shadows, slight film grain, muted natural
                    colour, no text, no props beyond the subject.
                    1 hero: wide counter, steel tumbler in davara, left third, frothy
                      kaapi, empty granite to the right for the slip.
                    2 by-two: same light, two tumblers each half full.
                    3 bites: khara bun, benne biscuits, Maddur vade on a steel plate.
                    4 decoction: the two-tier filter, top chamber lifted, last drips.
Motion:             One orchestrated moment: when you change strength the coffee colour
                    blooms from the centre out (500 ms) and a single ripple crosses the
                    surface. The token "prints" (slides up from the slip, 450 ms).
                    Feedback: hover 160 ms, press 120 ms. Reduced motion: instant state
                    changes, no ripple, no slide.
Copy:               Headline: "Filter coffee from a window on 8th Cross."
                    Support: "Sanna is a standing-only coffee counter in Malleswaram,
                    Bengaluru. Choose how you take it, print a token, and skip the queue."
                    CTA: "Print my token · ₹36" → the token says "Token 27".
                    Category words: "filter coffee", "coffee counter".
Defaults rejected:  1 Espresso café, latte-art photo, cream + serif + terracotta →
                      Bengaluru filter coffee, steel + granite + marigold, one Kannada-
                      capable sans.
                    2 Full-bleed moody interior photo with "Visit us" → the counter as
                      a working order form.
                    3 Menu as a photo card grid → a priced index with ring markers.
                    4 "Our story" + testimonials + Instagram grid → none; no proof exists.
                    5 Giant footer wordmark → the page ends at the window with the hours
                      and your token number.
Levers not pulled:  no spec table, no stats, no FAQ, no tweaked Latin glyph, no
                    "01/02/03", no closing CTA banner.
```

Changes made during the build: the slip title became "Order a filter coffee ahead" and the
CTA became "Get my token" (was "Print my token"; see stranger test). The wordmark is real
SVG paths: Anek Kannada instanced at wdth 80 / wght 640 with fontTools, Kannada shaped
with HarfBuzz so the ಣ್ಣ conjunct is correct.

## Critique

Two full rounds. Evidence in this folder: `shot-*` (1440 × 900 and 390 × 844), `test-*`
(interaction states), `sbs-*` (side by side). Interaction test script:
`.research/sanna-interact.mjs`.

```
CRITIQUE
Slop Index:          2 (hero 0)
                     +1 Three same-structure items in a row (the strength cups).
                        Justified: one object at three states of the only variable the
                        customer controls, cropped from the hero photo; each is a working
                        control that sets the order, not an icon card.
                     +1 Generated imagery with minor tells: the Maddur vade read a little
                        like hash browns and the khara bun has a slight sheen. Labelled
                        "illustrative" in captions and alt text; needs real photography.
                     slop-check.mjs: 0 mechanical tells (both rounds).
Screenshot moment:   Choosing "Strong" and watching the kaapi in the steel tumbler bloom
                     darker from the centre out on the granite counter; then the printed
                     token, number stamped in the marigold tumbler ring.
Stranger test:       Judged cold on shot-desktop.jpg / shot-mobile.jpg. It is "a tiny
                     filter-coffee counter in Bengaluru", for "people nearby who want a
                     coffee without queueing", and they'd click "Get my token" after
                     choosing a strength. Round 1: 4/5. Confusion: "Print my token" read
                     as a physical printer, and nothing said "order ahead". Fixed slip
                     title and CTA. Round 2: 5/5.
Tests failed/fixed:  Round 1
                     - Wordmark clipped: an outer viewBox with a negative origin shifted
                       <use> content down about 27 px (nav, map pin). Fixed viewBoxes.
                     - Headline flush to the viewport edge: the padding shorthand on
                       .intro/.strength/.menu wiped the wrapper margins. Padding-block.
                     - Desktop slip taller than the fold; the CTA was hidden at 900 px.
                       Rows became legend-left / choices-right.
                     - Mobile first screen had no action (390 px test). The order dock
                       now shows whenever the slip isn't in the middle of the viewport.
                     - Strong/Light tints too timid to read as a change. Pushed them.
                     - Images ignored aspect-ratio (no height:auto); the menu photo was
                       an accidental portrait, and a default figure margin shrank it.
                     - Footer wordmark letters black on granite (paths lacked fill).
                     - Two links under 44 px tall; "1 × Benne biscuits (four)" wording.
                     Round 2
                     - Numbers tic (7:40 metro, 25 minutes, warm by 7): pruned.
                     - Map labels ~6 px on phones: enlarged.
                     - Focus ring marigold on steel ~2:1: decoction ring on light
                       surfaces, marigold kept on granite.
                     Passing: swap (Kannada lockup, tumbler ring, token, 8th Cross map
                     can't move to another café); thumbnail (the cup reads at 300 px);
                     squint (the cup dominates the hero, the headline is second);
                     skeleton (stacked counter / object row / photo + index / overlap
                     image / text + map: no repeats); 390 + 360 px (no overflow, targets
                     ≥ 44 px); keyboard (Tab through the slip, arrows within groups, Enter
                     prints, focus moves to the token, "Change my order" returns focus);
                     touch (tap through on a 390 px hasTouch context); reduced motion (no
                     bloom, ripple, or slide; tints apply instantly); one h1; 544 words.
Reference gaps:      vs Graza, Cal.com, Noma (sbs-hero.jpg, sbs-full.jpg)
                     1 Identity: Graza's wordmark owns its first screen; ours was a 40 px
                       nav item. Stamped the lockup on the token slip (its native place),
                       enlarged the nav mark.
                     2 Below the fold: references' lower sections are crafted; our map
                       was a thin-line wireframe. Redrew as a figure-ground street plan
                       with plots, the café lot, and the flower sellers in marigold.
                     3 Copy at the moment of action: Cal.com's widget says exactly what
                       happens; ours said "Print". Now "Order … ahead" and "Get my token".
                     Still weaker: Graza/Noma photography is real, full-bleed, and high
                     resolution; our hero is a 1280 px generated frame upscaled to 1440.
Removed accessory:   The caption on the counter photo ("This is your coffee. It changes
                     as you choose…"). The bloom already says it; the page got cleaner
                     and the desktop slip gained room.
Human must supply:   Real overhead photography on the real counter (same image rule),
                     with masks for the live tint; real address, prices, hours, blend,
                     brew timing; a native-speaker check of every Kannada string; a real
                     order backend (the token is a front-end demo and says so); a
                     licensed or confirmed font choice if the brand wants its own face.
```

Revision (director note): the mobile order bar now appears only when the order card is out of view (it hides 96 px before the card reaches it, and the footer reserves room for it); a scroll scan at 390 and 360 found zero overlaps with card controls or helper text, before and after the token is printed. The hero photo is capped at its native 1280 px with a 96 px fade into the granite at wider screens, so it shows at 1.0× at 1440, not 1.125×. The 360 nav no longer wraps. slop-check: 0 tells.
