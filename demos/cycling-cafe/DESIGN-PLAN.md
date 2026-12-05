# Musette: design plan

Brief (verbatim): "make a website for a modern cycling 3rd space coffee shop"

```
DESIGN PLAN
Subject:            Musette (assumed): a cycling café, workshop and bike room at the bottom of
                    Swain's Lane, London N6, the short steep hill north Londoners ride repeats on
                    (about 900 m at about 7%). Open Mon–Fri 06:00–18:30, Sat 06:45–17:00,
                    Sun 07:30–17:00 (assumed). Coffee and food, a same-day repair bench, a bike
                    room with lockers and two showers for commuters, long tables for anyone who
                    wants to sit all day. Group rides leave from the door four times a week.
                    "Musette" is the cotton feed bag handed to racers mid-stage, and the old
                    Paris bal-musette: a neighbourhood café-dance hall, a third place. All names,
                    prices, times and routes are concept data and are labelled as such on the page.
Audience & job:     Three people on one phone: (1) a local rider checking what time Saturday's ride
                    leaves and when it's back; (2) a commuter wondering if they can shower and
                    lock a bike before work; (3) a neighbour with a laptop who wants a good café
                    and wonders if non-riders are welcome. Single verb: JOIN (a ride, or a table).
Proof available:    None. It's a concept café. No testimonials, ratings, rider counts or press.
                    The ride board, prices and opening hours are the evidence of life.
Voice:              Friendly, exact, dry. Anti-adjective: macho (no "suffer", "pain cave", "earn
                    your coffee").
Desire:             Hunger plus belonging: low sun on a concrete floor, steam off a cup, bikes
                    hung on the wall, somewhere you'd like to be at 7:40 on a cold morning.
                    Moment of desire: the hero photograph, cut to the exact shape of the hill
                    outside the door.
Native material:    stage profile (roadbook), horaire probable (the roadbook timetable that gives
                    passing times at three average speeds), musette bag, bidon, race number and
                    four safety pins, wall hooks and a repair stand, chain grease, bar tape,
                    cleats on concrete, the regroup at the top, "no-drop", hill repeats, the café
                    stop, London stock brick, KOM polka-dot red, white road paint, wet tarmac,
                    team-kit lettering set wide so it reads at speed.
Signature move:     The page is drawn like a race roadbook's stage profile: the climb outside our
                    door is the line that crops the hero, maps every ride, and charts the room's day.
Through-line:       Hero: the photograph is cropped to the profile of Swain's Lane, with
                      "Our door" at the foot and "Highgate village" at the top, like roadbook leaders.
                    Room: the day is drawn as a profile; the line rises when riders come back, flattens
                      into quiet laptop hours. Tells non-riders when to come.
                    Rides: each ride has its own profile silhouette plus a live horaire probable: pick
                      your average speed and the "back for coffee" time recalculates.
                    Menu: ordered along a ride, not by course: before, in your pocket, after, all day.
                    Visit (quiet return): the hill one last time, as the route from Gospel Oak station
                      to the door.
Identity:           Wordmark: monoline lowercase "musette" drawn as SVG strokes with round caps (the
                    weight of bar tape and cable housing); the two t's share one sloping crossbar,
                    a compact-geometry top tube. Owned device: the hill line (Swain's Lane profile,
                    drawn as a 2 px KOM-red line with a dot at "you are here / our door"). Appears in the
                    hero crop, ride profiles, day profile, visit route and favicon. Image rule: every
                    picture is shot at standing eye height on a 35 mm lens in available light only
                    (no flash, no studio light), Portra-like grade, fine grain.
Hero composition:   Full-bleed photograph, cropped to the hill. The photo fills the area under the
                    profile; the headline sits in the "sky" over the low left end. Chosen because
                    the hill is the reason the café exists.
References:         Cowboy (a bike in a real street, rider-as-mood, plain line); Noma (the place and
                    the light, almost no UI); Graza (food voice: loud, specific, priced).
Type:               One family, three widths: Archivo variable (Google Fonts).
                    Display: Archivo wdth 118, wght 560, −0.03 em, line-height 0.98. Team kits and frame
                    decals are set wide so they read at speed; that's the reason for the width.
                    Hero ~68 px desktop / 40 px mobile.
                    Body: Archivo wdth 100, wght 400, 17 px / 1.5, ≤ 62ch.
                    Roadbook labels: Archivo wdth 72 (condensed), wght 560, 13 px, small caps only on
                    profile place names. Tabular figures on all times and prices.
Color:              --roadpaint  #FAFAF8  base (white road marking paint, not cream)
                    --tarmac     #1A1D20  ink; also the one dark section (rides leave in the dark)
                    --kerb       #5F6468  secondary text (5.9:1 on roadpaint)
                    --chalk      #E2E4E1  hairlines
                    --pois       #D2232C  accent: the KOM polka-dot red. The hill line, primary button,
                                          the "our door" dot. Nothing else.
Layout:             12 columns, 24 px gutters, 56 px desktop margins / 20 px mobile, max 1440.
                    Left-aligned. Density medium-low (hospitality: air), rides section denser.

                    ┌──────────────────────────────────────────────────────────────┐
                    │ musette  Cycling café, Swain's Lane   Rides Menu Workshop Visit [Join a ride] │
                    │                                                         ___/ │
                    │ A cycling café at the                              ___/PHOTO │
                    │ bottom of Swain's Lane.                       ___/  bikes,   │
                    │ Coffee from 6:00 ... support line        ____/    rider,     │
                    │ [Join a ride]                    ______/           window    │
                    │ ●________________________________/                           │
                    │ Our door        PHOTO (floor, counter)       Highgate village │
                    └──────────────────────────────────────────────────────────────┘
Sections:           1 Hero: photo cut by hill
                    2 Room: statement, day line, photo
                    3 Rides (dark): index with speed toggle
                    4 Menu: photo beside ride-ordered list
                    5 Workshop & bike room: big photo, two short price lists
                    6 Visit: route line, address, hours
                    7 Footer: legal, concept note
Shape & depth:      Pill buttons and toggles (tyre-round, friendly); photos and panels 0 px; no shadows;
                    1 px chalk hairlines only where lists need them.
Imagery:            Level 2 (people in context) as illustrative mood, labelled "Illustrative image".
                    No faces toward camera. 5 generated images, one rule (35 mm, eye height, available
                    light, Portra grade, grain, no text/logos):
                    hero (16:9) café interior 07:40, sun raking across concrete, bikes hung on brick right;
                    room (4:3) long oak table at 14:00, laptops and a helmet on the bench;
                    dawn (16:9) 06:10, bikes against the lit café window, rear lights on, blue hour;
                    food (3:4) flat white, rice cake, banana bread, worn gloves on the oak counter;
                    workshop (4:3) steel road bike in a repair stand by the window, mechanic working.
Motion:             One orchestrated moment: on load the red hill line draws from "Our door" to
                    "Highgate village" (1.4 s) while the photograph settles under it. Feedback: hover
                    160 ms (one property), toggle 240 ms. Reduced motion: line drawn instantly.
Copy:               H1: "A cycling café at the bottom of Swain's Lane."  ("cycling café" names it.)
                    Support: "Coffee from 6:00, a same-day workshop, showers for commuters and long
                    tables for everyone else. You don't need a bike to sit down."
                    Primary CTA: "Join a ride" → section titled "Join a ride".
Defaults rejected:  1 Retro cycling-café costume (penny-farthing, script logo, kraft paper, vintage
                      Peugeot jerseys) → wide modern kit lettering and a crisp roadbook profile.
                    2 Split hero with a latte on the right and "Fuel your ride" → a photograph cut
                      to the real hill, with a plain category headline.
                    3 Warm off-white + serif + terracotta "café" palette → road-paint white, tarmac,
                      one KOM red.
                    4 Testimonials, "2,000+ riders" stats band, Instagram grid → none; the ride board
                      is the evidence.
                    5 Menu as a card grid by course → a list ordered by where you are on a ride.
                    6 Giant footer wordmark ending → the hill returns as the walk from the station.
Levers NOT pulled:  no tweaked-glyph hero logo moment, no spec table under every image, no FAQ,
                    no closing CTA banner, no fact line beside the hero button.
```

Changes from the plan made during critique: the wordmark's shared "tt" crossbar is ink, not red
(strangers read the red bar as a strikethrough). The hero CTA became "See this week's rides" (rides
need no booking, so "Join" promised a sign-up that doesn't exist). The section headlines were rewritten
away from two-part aphorisms. Hero image swapped to a frame composed for the hill crop (two riders at
the window, the street climbing outside).

```
CRITIQUE
Slop Index:          Hero 0. Page 2.
                     1. Hyper-specific times in a lot of microcopy (06:15, 07:05, 18:30, captions).
                        Kept: a ride board and opening hours are this café's real content, and the
                        "back for coffee" times are computed live, not decoration.
                     2. Hairline-ruled lists in two places (the menu, opening hours). Kept for the
                        menu, which is genuinely a price list. The workshop price table was
                        rewritten as plain sentences to stop the pattern spreading.
                     Checked and absent: serif reflex, eyebrows, mono labels, gradient/glow, glass,
                     bubbly radius, icon cards, stats band, testimonials, logo wall, FAQ, closing CTA
                     banner, giant footer wordmark, "→" links, fade-up-on-scroll, banned phrases.
                     slop-check.mjs: 0 tells detected.
Screenshot moment:   The hero photograph cut to the exact profile of Swain's Lane, with the red line
                     running from "Our door" up to "Highgate village". All five strangers named it
                     unprompted as the thing they'd send to a friend.
Stranger test:       Five fresh agents, first-screen screenshots only (desktop + phone).
                     Run 1: 4/5. "I first took the red curve for a decorative wave"; "'Join a ride'
                       doesn't say if it's free or what pace." → labelled the slope "Swain's Lane, the
                       hill, about 900 m at 7%"; "free group rides" moved into the support line.
                     Run 2: 4/5. "'Swain's Lane' assumes I'm local"; "the red line through 'tt' looks
                       like a strikethrough"; slope label had no tick. → "north London" in nav lockup,
                       crossbar inked, leader tick added.
                     Run 3: 4/5. "Can't tell if it needs booking"; "no hours past 6:00"; "phone nav
                       missing." → support line rewritten with hours and "no booking"; nav links shown
                       on phones.
                     Run 4: 4/5. "Says 'no booking' but the button says 'Join a ride'." → CTA "See this
                       week's rides", section retitled to match, duplicate nav button removed.
                     Run 5: 5/5. "A cycling café at the bottom of Swain's Lane in north London, serving
                       coffee and running free group rides... for local cyclists of any level and
                       people who just want coffee... I'd click 'See this week's rides'."
                     Every run said "Illustrative image" makes the photo feel less real. Kept: the
                     brief requires generated imagery to be labelled.
Tests failed/fixed:  Squint/thumbnail: one focal point per viewport. The hero reads at 300 px as
                       "bikes, riders, a hill".
                     Skeleton: the rides header was a split headline-left/text-right, the same as the
                       room section → restacked. The room's three-item facts row was close to
                       "three identical cards" → removed (accessory test).
                     Native material: (1) the stage-profile crop of the hero, (2) the horaire probable
                       (return time at your average speed), (3) the menu ordered along a ride
                       (before / in your pocket / after) with the musette bag as an item. All are
                       structure, not decoration.
                     Real content: the longest ride description and the longest menu item (the
                       musette) wrap cleanly at 390 px; Sunday's fixed-pace ride shows its own label
                       ("Set pace 22 km/h"). Not tested: +30% copy length or a missing image.
                     390/360/320: no horizontal scroll after shrinking the nav at ≤370 px; the hero
                       headline, support line and CTA are above the fold at 390 × 844; tap targets
                       44 px+.
                     1024: the support line ran into the photo → capped at 43vw.
                     Mobile: the day chart and route chart were unreadable (scaled SVG) → both now
                       redraw at real pixel width with shorter labels; the menu's floating dots got a
                       vertical ride line on phones.
                     A11y: one h1, ordered h2/h3; speed toggle uses aria-pressed; the ride list is
                       aria-live; charts have <title>; focus ring in KOM red (night red on dark); reduced
                       motion skips the line-draw. Contrast: kerb #5F6468 on roadpaint is 5.9:1; white on
                       pois is 5.0:1.
                     Function: the speed toggle recalculates every "back around" time; "Add to
                       calendar" downloads a valid .ics for the next occurrence; "open now" uses
                       Europe/London time; no console errors.
Reference gaps:      Against Cowboy, Noma and Graza (sbs-hero.jpg, sbs-full.jpg):
                     1. Image scale below the fold: theirs run photography edge to edge; mine boxed
                        the room photo in 9 columns → made it full-bleed (52vw tall).
                     2. The menu read like a ledger next to Graza's product-first sections → food
                        photo enlarged to 7 columns, bleeding off the right edge, text set above it.
                     3. Identity in the nav: Cowboy and Graza's wordmarks hold the bar; mine was small
                        and its red crossbar misread → wordmark 112 → 128 px, crossbar inked.
                     Second pass: the hero is more ownable than Cowboy's ("Riding reinvented" could be
                     anyone's); Noma and Graza still give more of the first screen to the photograph.
                     That is deliberate here, because the paper "sky" above the hill is the idea.
Removed accessory:   The three-item facts row under the room photo ("No time limit / Sockets at every
                     seat / Bikes optional"). It repeated the paragraph above it and read like icon
                     cards without icons. The page is better without it.
Human must supply:   Real photographs of the real café (same rule: 35 mm, eye height, available
                     light). Real address, hours, prices, ride routes and GPX-derived profiles.
                     The real gradient and length of Swain's Lane from survey or Strava data (the
                     page says "about 900 m at about 7%", and the profile shapes are schematic).
                     A real contact email and booking/membership flow for the bike room. A
                     hand-finished wordmark (the SVG letterforms are a sketch). An OG image at 1200 × 630.
```
