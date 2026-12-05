# Sydney Zoo: unofficial concept redesign

Brief (verbatim): "make a website for the sydney zoo"

```
DESIGN PLAN
Subject:            Sydney Zoo, a real zoo in Bungarribee, in the Western Sydney Parklands, on the Great
                    Western Highway, about 35 km west of the Sydney CBD, on Darug Country. This is an
                    UNOFFICIAL concept: the identity is invented and labelled as such. Prices, hours,
                    age bands, the animal list, facilities and transport details are unknown to me, so
                    they appear as marked placeholders or labelled concept data. (assumed) The real
                    site's job is ticket sales and day planning for families.

Audience & job:     Parents of kids aged roughly 2–12 in Greater Sydney (many from the west, arriving
                    by car), on a phone on a Thursday night planning Saturday. Single verb: BOOK
                    (buy tickets). Secondary: plan (hours, getting there, heat, prams).

Proof available:    None I can verify (no ratings, visitor numbers or awards). So no proof section.
                    The only "numbers" are general zoology (rough adult animal heights) and the
                    Western Sydney geography above.

Voice:              Plain, warm, a bit funny. Anti-adjective: "magical".

Desire:             Awe, the way a five-year-old feels it: craning up at a giraffe that is four
                    times taller than they are. Moment of desire: the hero photograph, a giraffe
                    shot from one metre off the ground, its head in the hot Western Sydney sky,
                    with a hairline across the photo at the horizon labelled as a five-year-old's
                    eye level. Screenshot moment: the height lineup, where every animal stands on
                    one ground line at true relative scale and you drag your own kid's height
                    across them.

Native material:    the kid's-eye view (≈1 m); the pencil height marks on a family's door frame;
                    the zoo height chart ("are you as tall as…"); species signs (common name,
                    scientific name); the ticket and wristband; the Western Sydney summer (hotter
                    than the coast, hats, water bottles); Cumberland Plain woodland (forest red gum,
                    grey box, ironbark, golden wattle); dry straw grass; the car trip out west
                    (Great Western Highway, brown tourist signs); prams, picnic rugs, the map you
                    get at the gate; Darug Country.

Signature move:     The photograph, at kid height: every animal is photographed from one metre off
                    the ground, a five-year-old's eye level, and the page marks that one metre as a
                    hairline (in a level photo the horizon sits exactly at camera height, so the
                    line is true, not decorative).

Through-line:       Hero: the one-metre horizon line runs across the giraffe photo; everything
                      above it is taller than your kid.
                    Lineup: the same line becomes your kid's height, draggable, across animals
                      standing at true relative scale on one ground line.
                    Tickets: priced by who's coming, set as pencil marks on a door frame
                      (adult, child, little one) at their eye heights; family and concession below.
                    From down here: three portraits, each with its one-metre horizon marked; you
                      look up at the kangaroo and down at the meerkat.
                    (Pacing: loud hero, playful lineup, quiet tickets/portraits/plan, a last line
                    in the footer acknowledgement.)

Identity:           Wordmark: "Sydney Zoo" outlined from the display face (heavy, condensed) and cut
                    clean through by one horizontal gap, the one-metre line running through the
                    letters. Owned device: the one-metre line, a 1.5 px rule with a short end tick
                    and a small label, used in the hero photo, the lineup, the ticket door frame,
                    the portraits and the wordmark itself. Image rule: "Shot with the camera held
                    level at one metre, in hard mid-afternoon Western Sydney sun from the left."
                    Favicon: the cut Z.

Hero composition:   Full-bleed image with type over it (A24 / Climeworks), because the photograph
                    is the product: the animals. Mobile recomposes: headline, line and button on
                    white first, the photo directly after.

References:         Climeworks (one landscape image + a literal line saying what they do),
                    A24 (full-bleed image, big owned type sitting on it),
                    Wise (an owned colour flooded once, so a thumbnail is recognisable).

Type:               Bricolage Grotesque only (Google Fonts, variable: opsz, wdth 75–100, wght).
                    Reason for heavy weight: families and kids, poster voice; zoos speak loud.
                    H1 ≈ 112 px desktop / 52 px mobile, wght 760, wdth 78, tracking −0.035 em,
                    line-height 0.9. H2 48–64 px, wght 700, wdth 82, −0.02 em, 1.0.
                    Body 18 px / 1.5, opsz 14, wght 400; labels 13 px, wght 600, sentence case
                    (no tracked caps eyebrows). Tabular numerals for prices and heights.

Color:              --noon      #FFFFFF  base (the white glare of a Western Sydney noon; also lets
                                         the cut-out animals sit on true white)
                    --ironbark  #1F1C18  ink (ironbark trunk, near-black brown)
                    --bark      #5B554C  secondary text (grey box bark), 7:1 on white
                    --wattle    #F4C21A  the one accent, used as a field (tickets) and the primary
                                         button (golden wattle in flower on the Cumberland Plain)
                    --straw     #EFEBE1  quiet surface / hairlines at low alpha (dry summer grass)
                    --gum       #6F7D67  eucalyptus leaf; only in the map, never as an accent

Layout:             12-col, 32 px gutters, 64 px margins desktop / 20 px mobile, max 1360.
                    Left-aligned. Density: medium-low in hero, dense in Plan (scanners).

                    +--------------------------------------------------------------------+
                    | [Sydney Zoo] Western Sydney   Visit  Animals  Tickets   (Buy tickets)|
                    |                                                                    |
                    |  The zoo at                                       giraffe head ↗   |
                    |  kid height.                                      |               |
                    |  Sydney Zoo is in Bungarribee, Western Sydney.    |  neck         |
                    |  (Buy tickets)  Plan your day                     |               |
                    |—— 1 m: a five-year-old's eye level ————————————— body ———————————— |
                    |  dry grass, gum trees                             legs            |
                    | Illustrative photo · concept                                       |
                    +--------------------------------------------------------------------+

Sections:           1 Hero: full-bleed photo, overlay.
                    2 Lineup: scale chart, interactive.
                    3 Tickets: yellow field, door-frame marks.
                    4 From down here: uneven photo trio.
                    5 Plan your day: dense practical grid + schematic map.
                    6 Footer: acknowledgement, disclaimer, links.

Shape & depth:      Photos and fields at 0 radius; buttons pill (a ticket/wristband in hand, and
                    the familiar consumer tap target). No shadows except the real contact shadows
                    inside the photographs. Hairlines at ~12% ink.

Imagery:            Level 6/7 honestly: generated illustrative photographs, labelled as such.
                    Field brief: real animal, documentary, camera held level at 1.0 m so the horizon
                    sits mid-frame; hard mid-afternoon sun from the left, crisp short shadows;
                    dry straw grass, Cumberland Plain eucalypts (grey box, forest red gum) on the
                    horizon; pale hazy sky; 35 mm lens at f/8 (background readable, no bokeh soup);
                    grade: dry, slightly faded, warm-neutral, fine grain. Hero 16:9 giraffe, head
                    and neck high, body right of centre, sky clear top-left for type.
                    Lineup brief: same hard sun from the left; full-body side view on seamless
                    white, contact shadow only; multiply-blended onto white so animals stand on
                    the page. Each trimmed and sized to true relative height.

Motion:             One orchestrated moment: when the lineup enters, the kid line draws across and
                    the animals settle onto the ground line in a 50 ms stagger (≤6 items). Feedback:
                    160 ms hovers, slider live. Reduced motion: everything static.

Copy:               H1 "The zoo at kid height." Support (22 px): "Sydney Zoo is in Bungarribee,
                    Western Sydney. Plan a family day out and buy tickets before you go."
                    Primary CTA "Buy tickets". Category words in plain language: "zoo", "Sydney
                    Zoo", "Western Sydney", "tickets".

Defaults rejected:  1. Jungle green + leaf patterns + safari wood signage → white, ironbark ink and
                       one wattle-yellow field from the local woodland; no costume textures.
                    2. A five-animal hero carousel with "Explore our animals" → one giraffe from
                       one metre up, with a true horizon line.
                    3. A rounded geometric "friendly" face (Nunito/Poppins) → condensed heavy
                       Bricolage Grotesque, poster voice.
                    4. "Things to do" icon-in-circle grid with paw-print bullets → a to-scale
                       height lineup you can drag.
                    5. TripAdvisor stars and a visitor-count stats band → no proof section at all.
                    6. Giant footer wordmark → footer ends on the Acknowledgement of Country and an
                       honest disclaimer.
```

Levers deliberately NOT pulled: no spec table, no stats band, no tweaked-glyph-only identity, no dark section, no "fact line" in the hero.

---

```
CRITIQUE (after 2 full rounds: shot.mjs at 1440×900 and 390×844, per-section captures,
slop-check, side-by-side vs taronga.org.au, zoo.ch/en, a24films.com; climeworks.com was a bot wall
and was swapped for A24)

Slop Index:          Hero 0. Page 1.
                     +1 Generated imagery with a mild AI tell: the low kangaroo portrait is very
                        frontal and near-symmetrical, with a slightly "posed" face. Kept because its
                        anatomy is correct and it makes the "look up" point better than the first
                        attempt (stilt-like hind legs, rejected). Labelled as a generated
                        illustration; real photography replaces it.
                     Checked and not counted: bold display (loud-voice reason: families, kids,
                     poster); the hero is not the "house hero" (full-bleed photograph with the
                     device drawn into it, no grey fact line); one diagram-like section (lineup)
                     plus a door-frame list and a small map against three large photographs, so
                     not an infographic brand; one scroll animation only (the lineup).
                     slop-check.mjs: 0 mechanical tells.

Screenshot moment:   The height lineup: meerkat, koala, lioness, kangaroo and giraffe standing on one
                     ground line at true relative scale, with a draggable "Your kid, 110 cm" line
                     and a live sentence ("taller than a meerkat and a koala, about as tall as a
                     lioness, but shorter than a red kangaroo and a giraffe").

Stranger test:       Judged cold from the first-screen screenshot only.
                     Desktop: "A zoo in Western Sydney (Sydney Zoo, Bungarribee); for families with
                     kids; I'd click Buy tickets." Clarity 5/5.
                     Mobile: same reading; headline, support line and Buy tickets all above the
                     photo, photo starts at ~460 px. 5/5.
                     Round-1 confusion fixed: the support line sat on the dark tree line and
                     "Plan your day" was hard to read there; the headline wrapped to three lines.

Tests failed/fixed:  Thumbnail: giraffe + yellow button read at 300 px. Pass.
                     Squint: one dominant element per viewport (giraffe; lineup giraffe; the word
                       Tickets; lioness; Plan heading). Pass.
                     Swap: Taronga's logo on this page breaks it (Bungarribee, Western Sydney heat,
                       Darug Country, 35 km west). Pass.
                     Default test: vs the obvious zoo site (jungle green, hero carousel, icon grid
                       of "things to do", TripAdvisor stars) this has wattle yellow from the local
                       woodland, one photo with a true height line, a to-scale lineup, no proof.
                     Native material as structure: the one-metre eye line (hero, lineup, ticket
                       door frame, wordmark cut); the door-frame pencil marks (ticket list); the
                       Western Sydney heat (Plan panel); Darug Country (footer).
                     Skeleton: hero = full-bleed photo overlay; lineup = scale chart toy;
                       tickets = colour field + door frame; down = panorama + photo pair;
                       plan = text grid + map; footer = acknowledgement + disclaimer. No repeats.
                     Real content: placeholders survive at +30% (TBC chips wrap cleanly); mobile
                       lineup scrolls sideways and opens on the giraffe end.
                     390 px: no horizontal scroll (measured 0 px); taps ≥ 44 px.
                     Accessibility: one h1, ordered h2/h3; slider is a real range input with a
                       live verdict; focus ring; reduced motion disables the lineup animation;
                       body text ≥ 7:1, tags ink-on-white.
                     Bugs found and fixed in round 1: ticket door-frame grid broken by a stray
                       element (names right, prices left); metre gridlines blanked behind animals
                       (animation isolated the multiply blend); kangaroo caption "taller than most
                       dads" contradicted the 1.6 m figure; mobile heading/lede ordering.

Reference gaps:      Round 1 vs Taronga, Zoo Zürich, A24:
                     1. Image: Zürich's tiger close-up is immersive and crisp; the giraffe was soft
                        (1280 px upscaled). Fixed: Lanczos upscale + light sharpen to 1920 px.
                     2. Identity: Taronga's badge and A24's mark hold the nav; the wordmark was
                        small and its cut vanished. Fixed: 30→36 px, cut widened to read at size.
                     3. Below the fold: A24 runs full-bleed images; "From down here" was a timid
                        three-up gallery with a buried heading. Fixed: full-bleed lioness panorama
                        with the heading in the sky, then a 7/4 kangaroo + meerkat pair.
                     Round 2: still weaker than the references on real content (events, habitats,
                     conservation stories) and on photographic fidelity; both need the real zoo.

Removed accessory:   The secondary "Plan your day" link in the hero (it sat on the tree line and
                     duplicated the nav), and a giant "Hot" display word in the Plan panel. The
                     page got calmer and the single action got clearer. Also cut the redundant
                     "Getting here" nav link.

Deviation from plan: The one-metre line is not drawn on the three portraits. Measured honestly,
                     the generated photos' horizons don't agree with 1 m on each animal, so the
                     portraits carry the idea in captions (Look up / Nearly eye to eye / Look down)
                     instead of a line that would be false.

Human must supply:   Real photography of Sydney Zoo's own animals shot to the image rule (camera
                     level at 1 m, hard afternoon light); the real animal list; prices, age bands,
                     concession rules, opening hours, last entry; parking, station and bus
                     details; pram/wheelchair/food facilities; a real ticketing link; confirmation
                     of the street number for the address; brand typeface if one exists; a
                     Darug-approved Acknowledgement wording.
```

---

```
DIRECTOR PASS (Dec 2026)

Brief from the director: protect the kid-height idea and the lineup; fix photography, wordmark,
headline tracking, hero crop and ticket placeholders.

1. Photography, regenerated as one set (the lineup cut-outs are unchanged and stay a separate,
   labelled system). New image rule: "Shot from about 1 m, a child's eye level; golden
   late-afternoon backlight with rim light; 85 mm at f/2.8; one zoo-context cue in frame; the
   animal is doing something; no frontal, symmetrical poses."
   - Hero: giraffe bending its neck down over a weathered timber deck rail, its eye at camera
     height, dark habitat foliage on the left for type. (Variant A rejected: busy backlit trees
     behind where the type sits.)
   - Kangaroo: grey kangaroo sitting back mid-groom, paw raised, under pale-barked gums.
   - Meerkat: on sentry by a log, a second one digging, seen through a low glass viewing window.
   - Lioness: three-quarter profile in long golden grass, rim-lit. (First attempt rejected: a tail
     tuft appeared in front of her paws, and the pose was near-frontal.)
   Each image inspected for anatomy (ossicones, ears, paws, tails, digit counts). All labelled as
   generated illustrations. Captions rewritten to match what is in frame.
2. Wordmark: the cut through the letters is gone (it read as struck-through text). The mark now
   stands on a measuring line with end ticks, a dimension line under "Sydney Zoo"; the favicon is
   the Z on the same line. Nothing crosses the letters.
3. Headline tracking: hero −0.035 em → −0.016 em, word-spacing +0.04 em, line-height 0.92,
   weight 760 at width 78. Tickets −0.045 → −0.02 em; section H2s −0.025 → −0.012 em. The letters
   no longer touch in "kid height", and it still reads big.
4. Hero composition: no more bare dirt. The giraffe's head fills the right half; the white
   one-metre line runs from the left edge at the giraffe's eye height (the camera's height) and
   stops with a tick just short of its face. Label: "1 metre: a five-year-old's eye level. Here,
   the giraffe came down to meet it." The copy is anchored low on the dark foliage, above the rail.
   The line is placed by script in image space, so it holds at 1024, 1280, 1440 and 1920; the
   image shifts right below 1100 px so the copy never runs onto the muzzle. Mobile: type on white
   first, then a square crop with a short "1 metre" line and a caption underneath. A soft top
   shade sits behind the white nav only (nav over imagery).
5. Placeholders: "[$ TBC]" brackets replaced with one consistent treatment: a dashed outline pill
   reading "Price to come" for every price, and a light dotted "to come" for age bands, hours and
   facilities; the legend in Plan says "Anything dotted like this is still to come."

Checks
  Stranger test (first screen, cold): "Sydney Zoo, a zoo in Western Sydney; for families; Buy
    tickets." 5/5 at 1440 and 390; still clear at 360, 1024, 1280, 1920.
  slop-check.mjs: 0 tells. Horizontal overflow: 0 px at 360/390/1024/1280/1440/1920.
  §15 second-order review:
    - "Hands holding the product, shallow depth, warm light as the default photograph": the set
      is now uniformly warm and shallow, which was the director's art direction. Justified here
      as one consistent image rule tied to the subject (kid's-eye height, late-afternoon zoo
      visit). No hands or products. Watch it: no further warm/shallow-only sections.
    - House hero / "headline left, object right": the hero is a full-bleed photo with the device
      drawn into it, not a split; no grey fact line; one action.
    - No dark/light alternation (photo, white, yellow, photo, white, white, footer), no spec table
      by default, no giant footer wordmark, headlines vary (statement, question, label,
      fragment, imperative).
  Slop Index: hero 0, page 0 (the frontal kangaroo is replaced). One watched item, noted above.

Remaining weaknesses
  - The generator caps at 1280 px, so the hero is upscaled about 1.25–1.5× on large screens;
    the shallow focus hides most of it, but real photography is still needed.
  - The kangaroo's second forearm is hidden behind the raised one; the "mid-groom" action is
    implied rather than shown.
```
