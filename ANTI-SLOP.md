# ANTI-SLOP.md

**A design operating manual for AI agents (and the humans steering them).**
Drop it in your repo, point your agent at it, and stop shipping the same cream-serif-terracotta, purple-gradient, three-card, "Elevate your workflow" page as everyone else.

Built from capturing **519 of the best websites on the internet end to end, across 34 categories**, plus the current picks of **23 design galleries** (Siteinspire, Awwwards, Godly, Minimal Gallery, Land-book, Httpster, and more). Every page was split into sections (**4,046 of them**) and every computed style was measured. Where this file gives a number, the number comes from that data.

This file is the **core**: read all of it, every time. [ANTI-SLOP-REFERENCE.md](ANTI-SLOP-REFERENCE.md) holds the evidence and options: full benchmarks, 24 industry playbooks, typefaces, 180+ reference sites, starter CSS. Open it for the industry you're designing for.

**Precedence.** The brief's explicit words always win. This file governs every axis the brief leaves open, which is usually most of them.

### Start here: the ten rules that matter most

1. **Clear first.** In five seconds a stranger knows what it is, who it's for, and what to click. Name the category in plain words, in large type (§11.0).
2. **Design from the subject, after looking.** Mine its real artifacts, materials, words, and structures, then screenshot 3–5 exceptional sites in its industry and take principles from them before you invent anything (§2). If a choice would fit a competitor too, it's a default.
3. **One signature move,** chosen after three genuinely different directions, then carried through at least three sections (§2, §3).
4. **One moment of desire:** something a stranger would screenshot (§4).
5. **Never fabricate proof.** No invented logos, reviews, ratings, or stats (§11.4).
6. **Refuse the AI defaults:** the accent word in the headline, tracked-caps eyebrows, purple gradients, glassmorphism, rounded card grids, stat strips, "→" everywhere, overused faces (§15).
7. **Be restrained.** Display weight ~400, one accent color, few gradients, no emoji. The best sites are the quietest (§1).
8. **Light one thing.** One focal point per screen; a dense product hero highlights one moment (§4, §7).
9. **Craft the imagery.** Art-directed, consistent, no AI tells, no fake 3D (§9).
10. **Look, then fix.** Screenshot desktop and mobile, get an independent design-director critique, score beauty separately from the Slop Index, and fix until desirability is at least 4 (§16).

And don't let this file become your template: choose which of its moves you *won't* use on each project (§15, second-order slop).

---

## 0. The one law

> **Slop is a default that survived because nobody asked "why this, for this?"**

Every visual and verbal decision must trace to **the subject, the audience, or the job**. If a decision would be identical for a different brief, it is a default: replace it, or write down why it is right *here*.

Great sites aren't great because they're minimal, dark, serif, or animated. They're great because **you couldn't swap the logo onto a competitor's page and have it still make sense**, and because **they make you want something**.

**Slop, concretely.** Prompt: *"brick landing page, red, 3D."* Typical AI result: a glossy 3D brick floating in the hero because the brand is called Brick; "Build on solid ground"; "Trusted by the best" over unverified logos; a giant "10x"; "We design and build *innovative* digital products" with one word in the accent color; "Our Process" in four numbered steps; "Our Numbers: 50+ · 98% · 15+ · 10+"; six icon tiles. None of it came from bricks.

**The cure, concretely.** Ask the subject. A brick is 215 × 102.5 × 65 mm with a 10 mm joint. Walls have *bonds* (running, Flemish, English, stack), which are real grid systems with names. Bricks carry a maker's mark in the *frog*. Clay fires to different reds depending on where it sat in the kiln. Every one of those facts is a design decision waiting to happen. **Specificity is the opposite of slop. Beauty is what makes specificity land.**

**Clarity comes before both.** A stranger glancing at the first screen for five seconds must be able to say **what it is, who it's for, and what to do next**. A distinctive page that visitors can't decode is worse than a generic page they can: they leave. Be clear first, then be specific, then be beautiful. Never trade the first for the other two.

---

## 1. What great looks like, measured

Central tendencies across 519 sites (full tables in Reference R1). Deviate on purpose, never by accident.

| | Great sites | Typical AI default |
|---|---|---|
| Hero headline | **56 px** median desktop (p90 96), **42 px** mobile; **5 words**; weight **400** most common, 66% ≤ 500; tracking −0.01 to −0.03 em; line-height ~1.0 | 64–72 px, bold, default tracking, 1.2 leading, 10+ words |
| Alignment | **67% left**, 32% centered | Everything centered |
| Typefaces | **2 families** (80% ≤ 3); **89%** of heroes use a distinctive or licensed face | Inter / Space Grotesk / Playfair / Instrument Serif |
| Serif heroes | **~10%** overall. Editorial 6/16, health 5/14; but beauty **0/12**, hospitality **0/12**, fashion 3/19 | A light, elegant serif whenever the brief says premium, calm, heritage, or "tasteful" |
| Uppercase | **1.4%** of text | Tracked caps eyebrow over every section |
| Color | **1** saturated accent; neutrals do the work | Purple-blue gradient, or cream + terracotta |
| Surfaces | **38% zero gradients**, 57% zero blur, median 2 shadowed elements | Glows, glass, soft shadow under every card |
| Corners | Pill 28% · 0–4 px 42% · 5–8 px 17% · **12–30 px only 14%** | `rounded-2xl` on everything |
| Emoji | **89% of great sites use none** | Emoji bullets and badges |
| Page | ~**9 sections**, ~**640 words**, ~8 screens | 12+ sections of filler |
| Proof sections | testimonials **20%** · logo walls **17%** · FAQ **16%** · stats band **12%** · homepage pricing **5%** · closing CTA banner **28%** | All six, every time |
| Rhythm | **49% never switch** light ↔ dark; only ~1 in 6 section transitions changes background | Dark, light, dark, light |

**The most important finding: the more design-celebrated a site is, the more restrained it is.** Gallery picks track tighter, use lighter weights, fewer gradients, and fewer emoji than other good sites. They concentrate boldness in one place and keep everything else quiet and exact.

---

## 2. The process (mandatory)

Do not choose a direction until steps 3–5 are written down. Do not write code until steps 1–7 are written down. The first idea is a hypothesis, not the design.

1. **Interrogate the brief.** One line each. If the brief doesn't say, propose a specific answer and mark it *(assumed)*. Never design for an unnamed, generic company.
   - What is it, concretely? (A noun a ten-year-old would understand.)
   - Who is it for, and what are they doing when they land here?
   - What is the page's single job? (One verb: order, book, start, read, download.)
   - What proof really exists? (If none, say so and design without a proof section.)
   - Voice: three adjectives and one anti-adjective.
   - **Desire: what should the visitor *feel* in the first three seconds?** (Hunger, calm, envy, trust, curiosity, awe.)
2. **Mine the native material.** List at least eight concrete nouns from the subject's real world: its **artifacts** (spec sheets, menus, tickets, charts), **materials**, **native typography** (signage, packaging, manuals), **native color** (sampled from reality, not Dribbble), **native structures** (timetables, bonds, scores, recipes), **native motion**, and **native language** (the words insiders use).
3. **Visit and screenshot 3–5 exceptional websites** before any direction. Two or more from this industry (Reference R7) and one gallery-level site. Use `node tools/shot.mjs <url> refs/<name>` when you can, and look at the pictures. If a capture fails, replace the site. Names copied from the reference list do not count.
4. **Extract principles.** For each site you actually saw: what is excellent, the principle you will borrow, and what would be wrong for this subject. Borrow a principle (how much of the screen the object gets, what they leave empty, what they refuse). Do not borrow their palette or their layout.
5. **Explore three distinct directions.** Three different signature moves (§3), not three palettes of one layout. "Headline left, object right" repeated in three colors is one direction. For each, write the move, the moment of desire, type, color sampled from the subject, the hero composition, and how the idea carries through three sections. Score each 1–5 on **clarity**, **desirability** (a stranger would screenshot it), **originality**, **fit**, and **risk of becoming generic anti-slop** (spec tables, repeated aphorisms, costume textures, the tasteful off-white house style).
6. **Select the strongest direction** and write why the other two lost. Prefer the one the audience would want to look at. The cleverest concept loses if it is cold. Then lock **one** signature move as a single sentence. If the winner still contains two moves, you have zero. Write how it **carries through at least three sections** (§3.1).
7. **Write the design plan** (§17): the moment of desire (§4), the identity (§3.2), the token system, and at least three defaults you rejected. Include an art-direction brief for every image you will generate or source (§9).
8. **Source or generate the visual assets** before layout has to compensate for them. One light, one grade, one image rule across the set. Generate several and keep the best. Product shots must match the subject as described.
9. **Build with real content**: real names, odd specific numbers (2,347, not 2,000), the longest likely strings. Honest placeholders only (§11.4).
10. **Screenshot** desktop and mobile at 1440 × 900 and 390 × 844, first screen and full page (`node tools/shot.mjs page.html shot`).
11. **Independent design-director critique.** A fresh agent gets the screenshots and [`tools/director-review.md`](tools/director-review.md) only. Not the brief, not the plan, not your reasoning. You do not grade your own page and call it the review.
12. **Score visual quality separately from the Slop Index.** Art direction, originality, typography, imagery, composition, desirability, each 1–5, with one sentence of evidence. The director's scores are the ones that count. A Slop Index of 0 can still be a boring page. **Desirability under 4 means the page is not done.**
13. **Fix and repeat.** Apply the director's notes, re-screenshot, run the stranger test on the first screen with a fresh agent ([`tools/stranger-test.md`](tools/stranger-test.md)), re-score the six marks, and remove one accessory. Stop only when the hero's Slop Index is 0, the page is ≤ 3, and desirability is ≥ 4.

---

## 3. Signature moves

The ten moves that recur across the best sites. Ship one. Choose it in §2 after three different directions, not as the first idea that comes to mind. It decides the hero and shapes the page. (Examples and failure modes for each: Reference R2.)

| Move | What it is | Refs |
|---|---|---|
| **Product as hero** | The real UI or object at real fidelity, big enough to read | Linear, Raycast, Granola, Oxide, Ramp |
| **Type as image** | One typographic statement at architectural scale, in a face with character | A24, Muuto, mymind, Ballet de Marseille |
| **The photograph** | One extraordinary art-directed image and almost nothing else | Graza, Cowboy, Soho House, Climeworks, Leica |
| **The object system** | One consistent material language for every visual | Teenage Engineering, Isomorphic Labs, Agrumea |
| **The live demo** | The hero *does* the thing | Cal.com, Ghostty, Perplexity, Brilliant |
| **The document** | The page reads like a set essay, catalogue, or spec sheet | Stripe Press, PlanetScale, Are.na, Albers Foundation |
| **The index** | A dense grid or list of real things | The Black Dial, Pentagram, Pudding |
| **Real data** | One true, surprising number with unit, comparison, and source | Waymo, Retro, Wise |
| **The manifesto** | A point of view in plain, specific, sometimes funny words | mymind, Oatly, Liquid Death, Ramp |
| **The color field** | One owned color flooded across whole sections | Wise, Muuto, Waymo, Mistral |

### 3.1 Carry the idea through

AI pages put the idea in the hero and then fall back to standard sections: a table, two columns of text, a form. A great designer's last section is still recognizably the same idea.

- **The signature move must shape at least three sections**, not just the hero. For each section, write one line: *how does this section express the idea?* If the answer is "it doesn't," redesign it or cut it.
- **Translate the idea into structure, not decoration.** If the idea is a view through a window, the window's grid can frame the prices. If it's a bond pattern, the page can be laid in courses. If it's a sound, the timeline can be a score. Repeating the hero image is not carrying it through.
- **Pace it.** Loud in the hero, quiet in the middle, back once near the end. The idea should return, not shout every time.
- **The scroll test:** screenshot any section below the fold with the logo hidden. You should still be able to tell which brand it belongs to.

### 3.2 Make an identity, not just a page

A page with a typed name for a logo is a template with a name filled in. The best sites are one surface of a brand system.

- **Draw a wordmark** as inline SVG, never the name typed in the body face. Options: a letterform modified from the display face (a cut, a join, a ligature, a swapped glyph), a monogram, a lockup with one device from the native material, or lettering taken from native typography (a stamp, an engraving, a sign, a label). It must hold up at 16 px as a favicon and at 400 px in a footer or hero.
- **Own one graphic device** derived from the native material, such as a rule, a crop, a frame, a unit, a pattern, or a mark. Use it at least three times with the same meaning. It should identify the brand in a crop with no logo.
- **Write one image rule** that every picture obeys (for example, "lit only by the product's own flame," "always at the height of a reclined chair," "shot in the yard at 6 p.m."). Consistency is what makes generated or mixed imagery feel like one brand.
- **Show the system working:** the wordmark in the nav, a favicon, and the device in at least three places. If the mark appears large, find a use native to the subject (stamped on the product, on a sign in a photo, as a section divider), not a giant footer wordmark; that has become a template move.
- **Vary the approach.** "The wordmark with one clever glyph tweak" is itself becoming a formula. Also consider lettering lifted from native typography, a mark that isn't letters at all, a monogram, or a plain, beautifully spaced wordmark whose identity lives in the device.
- **Avoid:** a letter in a rounded square, a geometric monogram in a circle, sparkles, a clip-art drawing of the product beside the name, and lowercase name + period as the whole identity.

---

## 4. Make it desirable

Removing slop isn't enough. A page that is specific, honest, and restrained can still be **cold**: all tables, ledgers, diagrams, and spec readouts. That's an infographic, not a brand. The best sites earn **attention with beauty** and **trust with specifics**, in that order.

- **Every page needs one moment of pure desire**: a photograph, an object, a material, a typographic composition, or an interaction so good someone screenshots it. Put it in the hero or immediately after.
- **Calibrate sense vs. information to the category:**
  - *Luxury, fashion, beauty, food, hospitality, home:* ~70% sensory, 30% information. Lead with image and material. Specs go below the fold, quietly.
  - *Consumer hardware, mobility:* the object, lit beautifully, first. Engineering second.
  - *Software, fintech, dev tools:* the product UI *is* the beauty; make it gorgeous, crisp, and legible. **Light one thing.** A product hero can be dense, but only one moment is highlighted (one record changing, one thread, one result); everything else is quiet, cropped, or revealed on interaction. If every row is highlighted, nothing is.
  - *Health, education, civic:* human warmth and clarity; real faces and plain words.
- **Beauty comes from craft, not decoration:** light, material, scale contrast, generous space, one perfect crop, type set with care. Not glows, gradients, or effects.
- **The screenshot test:** what on this page would a stranger screenshot and send to a friend? If the answer is "nothing," the page isn't done.
- **Cleverness is not desire.** A brilliant concept rendered as charts still needs one image that makes you feel something.
- **Desire never costs clarity.** The moment of desire sits beside a plain statement of what this is (§11.0), never instead of it.

---

## 5. Typography

- **One family, or two that are clearly different** (grotesk + serif, display + text, sans + mono for technical subjects). Never two similar sans-serifs.
- **Choose from the subject:** what type already lives in this world? Then find the closest high-quality face. Agents can't license fonts; use free faces with character (Reference R6). Use brand fonts if supplied.
- **Overused defaults**, allowed only with a written reason: Inter as display, Space Grotesk, DM Sans, Plus Jakarta Sans, Poppins, Montserrat, Manrope, Outfit, Sora, Instrument Serif, Playfair Display, Fraunces, Cormorant, DM Serif Display, Clash Display, Satoshi, Bebas Neue, Cinzel, Geist as a "neutral modern" default. (Inter is fine for UI and body text; it is not a personality.)
- **The serif reflex is the new default.** Asked for taste, agents reach for a light serif headline over a photo. Only ~10% of great heroes are serif, and even luxury categories mostly lead with grotesks or custom sans (beauty 0 of 12, hospitality 0 of 12, fashion 3 of 19). Use a serif display when the subject's own type is serif (publishing, newspapers, engraved plates, old signage) or the voice is literary. Otherwise use a sans with character and put the voice into scale, weight, width, and setting.
- **Display settings:**

| Size | Tracking | Line-height | Weight |
|---|---|---|---|
| 32–48 px | 0 to −0.015 em | 1.15–1.2 | 400–700 |
| 48–72 px | −0.01 to −0.025 em | 1.0–1.1 | 400–500 |
| 72–100 px | −0.015 to −0.03 em | 1.0 | 300–500 |
| 100 px+ | −0.02 to −0.05 em | 0.85–1.0 | 300–500 |
| Caps labels, 11–14 px | +0.04 to +0.08 em | 1.2 | 500 |

- **Default display weight 400–500.** Bold or black display is a loud-voice choice (sport, food, kids, posters).
- Break headline lines **by meaning**, and use `text-wrap: balance`. **Never** set one word in italic or the accent color as the "accent."
- **Scale:** 6–10 sizes per page (median 9). Ratio 1.2–1.25 for product UI, 1.333–1.5 for brand and editorial. Hero H1 ≈ `clamp(2.5rem, 1.6rem + 3.6vw, 6rem)`.
- **Body:** 16–18 px, line-height 1.4–1.6, measure 45–75 characters (`max-width: 65ch`), contrast ≥ 4.5:1. Tabular numerals for prices and data.
- **Uppercase and mono are voices, not decoration.** Keep uppercase to a few percent of text. Monospace is on 75% of dev-tool and SaaS sites but only 12% of consumer and culture sites; outside technical subjects, mono labels are a costume.

---

## 6. Color

- **One accent.** Use it *sparingly* (primary action, links, one highlight per screen) or *as a field* (flood whole sections). Never sprinkle it in five places.
- **Choose the background with a reason:** pure white (35% of great sites), tinted off-white (25%), tinted near-black (19%), pure black (12%), color field (9%).
- **Derive color from the subject:** sample five real-world sources (material, place, packaging, uniform, artifact). Pick base, ink, and accent. Name the variables after their sources (`--kiln`, `--mortar`, `--soot`), not after roles.
- **Tint the neutrals** toward the brand hue (OKLCH chroma 0.005–0.02).
- **Dark mode:** a tinted near-black (OKLCH L ≈ 0.13–0.18) with off-white text, never #000 on #FFF. Show elevation with lighter surfaces, not shadows.
- **Avoid unless the brief demands it:** indigo or violet primaries and purple-to-blue gradients; cream (#F4F1EA-ish) + serif + terracotta (#D97757-ish); near-black + one acid-lime accent + mono labels; mesh or aurora blobs; neon glows; gradient text.

---

## 7. Layout, grid, rhythm

- **Choose the hero composition from the signature move,** not by habit:
  - *stacked:* headline above a full-width product (Linear, Notion, Ramp)
  - *full-bleed image with type over it* (A24, Cowboy, Climeworks)
  - *type alone* (Albers, Waymo)
  - *the input as hero* (Perplexity, Cosmos)
  - *the index as hero* (Teenage Engineering, The Black Dial)
  - *one object on a field* (Leica, Boom, Oura)
  - *the split:* text left, object right

  The split is one option among seven, not the default.
- **Left-align by default.** Center only for one-line statements, input heroes, and app-download pages.
- **Grid:** 12 columns, 20–32 px gutters, margins of 24 px (mobile) to 48–80 px (desktop), max content width 1200–1440 px, text columns ≤ 680 px. Break the grid once, on purpose.
- **Asymmetry** (5/7, 4/8, 3/9) beats 6/6 everywhere.
- **Vary structure, not background:** change at least two of density, alignment, column structure, type scale, and imagery between adjacent sections. Keep one continuous ground unless a section is a genuine change of mood.
- **Spacing:** 4 px base; section padding 96–160 px desktop, 64–96 px mobile; more space between groups than within them.
- **Density from the audience:** scanners get density (Ramp, Bloomberg); slow readers get air (Kinfolk, Aman). "Medium everywhere" is a non-decision.
- **One focal point per viewport.**

---

## 8. Shape, surface, depth

- **One radius family** chosen by voice: sharp 0 px (editorial, luxury, architecture) · precise 2–4 px (enterprise, technical) · soft 6–8 px (product UI) · pill (buttons in consumer and fintech). 12–30 px "bubbly" is the AI default and the rarest professional choice. Nested radius = outer radius − padding.
- **Depth from tone, borders, and imagery,** not shadow soup. Use 1 px hairlines at 8–12% contrast. If you use a shadow, make it physical: tight, layered, and tinted.
- **No glassmorphism**, except a nav over imagery.
- **Gradients only depict light or material.**
- **Cards are not a layout.** Use them only for genuinely discrete objects. On great pages, card grids are about 1 in 5 body sections, and only 13% of pages are card-dominated.

---

## 9. Imagery, 3D, and generated images

**Hierarchy of evidence**, from most to least convincing (use the highest you can):
1. the real product
2. real people in real context
3. real material in macro
4. diagrams of real data
5. typographic composition
6. illustration with one consistent author
7. nothing

**Never use:** stock handshakes, people pointing at laptops, isometric teamwork, generic 3D blobs, chrome shapes, AI-sheen renders, abstract gradient wallpapers, emoji icons, or icon-in-circle grids.

**The craft bar for objects.** Never fake 3D with CSS gradients on boxes; it reads as clip art. Use one of these:
- **real 3D:** three.js with physically based materials, an environment map, tone mapping, soft contact shadows, and one considered light
- **an art-directed image**
- **an honest flat drawing:** technical, line, or illustration. An honest drawing beats a fake render.

**3D is allowed** when it is the product, an interactive object that explains something, or a consistent material system. It is slop when it's a decorative object named after the brand.

**Generating images** (if you have an image tool): write an art-direction brief, not a vibe.
- **Brief:** subject and moment · action · light (direction, quality, time of day) · lens and distance · surface and material · color grade tied to the palette · composition with room for type · aspect ratio.
- **Consistency:** one light, one grade, one lens feel across the whole set.
- **Aim for documentary realism:** imperfection, real texture, grain, natural skin, believable places.
- **Reject AI tells:** plastic skin, perfect symmetry, glossy CGI sheen, oversaturation, bokeh soup, text inside images, mangled hands, impossible reflections.
- **Product shots must match the product as described.**
- **Never present generated people as real customers, staff, or doctors.** Use them as mood, or label them.
- Generate several, choose one, and crop deliberately.

**No assets and no image tool:** build the product in HTML/CSS at real fidelity, draw with SVG from the native material, let type carry the page, or use honest placeholders at the correct aspect ratio with an art-direction note (`Photo: hands laying a header course, raking morning light, 4:5`).

---

## 10. Motion

- **One orchestrated moment** (the hero sequence, the demo, the reveal). Everything else is still.
- **Feedback motion** (hover, press, open, confirm) is welcome. Hover 120–200 ms, UI 200–300 ms, entrances 400–700 ms; stagger 30–60 ms, at most ~6 items.
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and `cubic-bezier(0.65, 0, 0.35, 1)` for moves. No bounce unless the brand is playful.
- **A hover changes one or two properties.** Honor `prefers-reduced-motion`.

---

## 11. Copy

0. **The first screen explains itself (the five-second rule).**
   - **Name the category in plain words, in large type.** The headline, or the line directly under it set at ≥ 20 px, must contain the word a stranger would use: *dentist, lighter, bricks, gradient pack, CRM*. Never leave the category to small print, the nav, or a picture that could be misread.
   - **A creative headline is allowed only when the line under it does the explaining.** "You'll spend most of it looking up." works only above "A family dentist in Hebden Bridge, where every chair sits under a window." If you can't write that line, write a plainer headline.
   - **An abstract brand name needs a descriptor beside it** (*Weaving Shed Dental*, *Kiribi — brass lighters*), at least in the nav lockup or the headline.
   - **The hero image must read as the category at thumbnail size.** If a stranger could mistake it for something else, recrop or reshoot.
   - **No jargon above the fold.** Insider terms (bond names, color spaces, file formats, model numbers) go below the fold, each explained in plain words the first time. Controls in the hero use visitor words first, trade terms second ("Pattern: Flemish bond").
   - **Show the deal plainly:** what the button gets you, and the price if it matters, at a readable size and contrast. Not in 12 px grey.
   - **Write for a smart 12-year-old:** short sentences, common words, one idea each. Distinctive is not the same as cryptic.

1. **Headlines:** 3–8 words (median 5). Say what it is, who it's for, or what changes, using concrete nouns and active verbs. **Swap test:** if a competitor could use it verbatim, rewrite it.
   - *Good:* "Remember everything. Organize nothing." · "Hail. Exhale." · "Time is money. Save both." · "Email for developers" · "Solve all disease" · "We remove CO₂ from the air for good" · "The computer, de-invented"
   - *Slop:* "Build on solid ground" · "A gold standard for the modern connoisseur" · "We design and build innovative digital products" · "Elevate your workflow"
   - A two-part aphorism is a voice once; four times, it's a formula.
2. **Support line:** 1–2 sentences, ≤ 25 words, in the visitor's words. It names what this is if the headline didn't, then adds the *how* or the *proof*. Save insider language for below the fold, where it builds trust instead of blocking entry.
3. **Banned phrases:** unlock · unleash · elevate · empower · supercharge · revolutionize · transform the way you · reimagine(d) · redefine · seamless · effortless · cutting-edge · next-gen · state-of-the-art · game-changer · best-in-class · world-class · robust · leverage · harness · streamline · synergy · holistic · bespoke/tailored solutions · innovative · all-in-one platform · at the intersection of · in today's fast-paced world · take X to the next level · we're on a mission to · crafted with care · designed for the modern X · connoisseur · timeless elegance · where X meets Y · not just X, it's Y · built for X, designed for Y · the X you deserve · say goodbye to X · trusted by the best · loved by teams everywhere · and so much more
4. **Never fabricate proof.** No invented customers, logos, testimonials, ratings, press, awards, user counts, or statistics. Round vanity stats ("50+ · 98% · 10x") are the loudest tell. Real numbers are specific, sourced, and comparative. If proof doesn't exist, omit the section or use an explicit placeholder: `[Customer quote: needs real source]`. Invented facts in a concept must be labeled as concept data.
5. **CTAs:** verb + object ("Order a sample box," "Book a table," "Download for Mac"). One primary action per viewport. The button label matches the next screen's title.

---

## 12. Page anatomy

**Build from the subject's evidence, not a section checklist.** Include a section only if you have the real material for it *and* it moves the visitor toward the single job.

| Section | Slop default | World-class move |
|---|---|---|
| Nav | Glass capsule, five links, gradient "Get started" | A drawn wordmark, 3–6 plain links, one action; part of the composition |
| Hero | Centered H1 with an accented word, two buttons, floating 3D object or glowing dashboard | The signature move plus the moment of desire; one headline, one support line, one action |
| Logos | "Trusted by the best" marquee with fade masks | Only real customers, static, with a specific line. Or skip it. |
| Features | 3 or 6 equal icon cards | Annotated product shots, a real table, short demos, varied by importance |
| How it works | "01 / 02 / 03" icons | Only for a real sequence; show the actual steps and durations |
| Stats | "50+ · 98% · 10x" gradient numbers | One real number with unit, comparison, and source. Or none. |
| Testimonials | Five-star card carousel | 1–2 real, named, specific quotes. Or none. |
| Pricing | Three cards, glowing "Most popular" | A clear table with real limits; recommend by position and plain text |
| FAQ | Eight questions nobody asks | Real objections, answered plainly. Or fold them into the page. |
| Final CTA | "Ready to transform your workflow?" banner | Restate the specific offer in the page's voice. Or end at the footer. |
| Footer | Four columns and "Made with ❤️" | Useful links, address, the real legal entity |

---

## 13. Mobile

- **Hero headline stays big:** median 42 px (≈ 11 vw), 36–51 px range. Body stays 16 px, measure ~35–45 characters.
- **Above the fold:** the first screen shows the headline, support line, and primary action. No cookie bar, announcement bar, and 100vh image eating it.
- **Recompose, don't just stack:** bring the product or image right after the headline. Tap targets ≥ 44 px. Replace hover-only interactions.
- **Test at 390 px and 360 px:** check that the longest hero word fits and nothing scrolls horizontally.

---

## 14. Craft and quality floor

**Craft:**
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs
- optical alignment of large type
- real quotes, dashes, ×, and `&nbsp;` between numbers and units
- tabular numerals in data
- one icon set with one stroke weight
- hover, active, focus-visible, and disabled states on everything interactive
- an on-brand focus ring and `::selection`
- underlined body links
- explicit image dimensions or `aspect-ratio`
- `font-display: swap` and a preloaded display face
- a designed favicon, OG image, and 404

**Quality floor** (never announced on the page):
- WCAG AA contrast
- full keyboard access
- one `<h1>` and ordered headings
- `<button>` for actions and `<a>` for navigation
- meaningful alt text
- reduced motion honored
- LCP < 2.5 s, CLS < 0.1
- no breakage from 320 px to 2560 px

---

## 15. The Slop Index

Score **+1 per tell**. The hero must score **0**. The page must score **≤ 3**, and every remaining tell needs a one-line justification tied to the brief.

**Concept**
- [ ] The brand name rendered as a literal 3D object or illustration
- [ ] A pun on the brand name as the headline
- [ ] No signature move; the page is a sequence of standard sections
- [ ] The logo could be swapped with a competitor's and nothing else would need to change
- [ ] No moment of desire: nothing on the page anyone would screenshot
- [ ] The idea lives only in the hero; below the fold is a sequence of standard sections
- [ ] No identity: the logo is the name typed in a font, with no drawn mark or owned device
- [ ] **Riddle hero:** the first screen doesn't say what it is in plain words; the category appears only in small print
- [ ] Trade jargon in the hero headline, support line, or primary controls

**Typography**
- [ ] An overused default face (§5) for display without a written reason
- [ ] One word in the headline italicized, bolded, or in the accent color
- [ ] Tracked uppercase eyebrows above most sections
- [ ] Monospace labels on a non-technical subject
- [ ] Display leading above 1.2, or untightened tracking on a large grotesk
- [ ] More than three families, or two similar sans-serifs
- [ ] Bold display weight without a loud-voice reason
- [ ] A light serif headline because the brief said premium, calm, or heritage (the serif reflex)

**Color and surface**
- [ ] An indigo/violet primary or a purple-to-blue gradient
- [ ] Cream + serif + terracotta without a subject reason
- [ ] Near-black + one acid or neon accent without a subject reason
- [ ] Mesh or aurora blobs, neon glows, or colored drop shadows
- [ ] Gradient text
- [ ] Glassmorphism other than a nav over imagery
- [ ] The same soft shadow under every card
- [ ] 12–24 px rounded corners on everything
- [ ] More than two saturated colors competing

**Layout**
- [ ] Everything centered
- [ ] Three or six identical icon cards
- [ ] The same section structure three or more times in a row
- [ ] "01 / 02 / 03" on content that isn't a sequence
- [ ] A bento grid because it's trendy
- [ ] More than one primary action in the first viewport

**Imagery**
- [ ] Generic 3D primitives, blobs, or chrome shapes
- [ ] Fake 3D made of CSS gradients on boxes
- [ ] Stock clichés (pointing at screens, handshakes, smiling teams)
- [ ] A fake dashboard with random charts and "+24%" badges
- [ ] A product hero where everything is highlighted, annotated, or connected at once
- [ ] Emoji icons or icon-in-circle grids
- [ ] Abstract gradient wallpaper as the hero visual
- [ ] Generated images with AI tells (plastic skin, CGI sheen, text in the image, bad hands)

**Copy and proof**
- [ ] Any banned phrase (§11.3)
- [ ] Invented logos, testimonials, ratings, or statistics
- [ ] Round vanity stats
- [ ] Section titles like "Our Process," "Our Numbers," "Selected Projects," or "Why Choose Us"
- [ ] A headline over nine words, or one a competitor could use verbatim
- [ ] A generic CTA where a specific one exists
- [ ] Middle-dot meta strings or "WORD — fragment" labels as decoration
- [ ] "→" appended to every link and button

**Motion**
- [ ] Every section fades up on scroll
- [ ] A logo marquee with gradient edge masks
- [ ] A typewriter headline, counting-up numbers, or rotating words
- [ ] A custom cursor, magnetic buttons, or hover-tilt cards with no purpose
- [ ] Animated gradient borders or rotating glows

**Second-order slop** (the "tasteful AI" house style that rule-following creates). This file's own moves become defaults if you apply all of them every time. For each project, choose which levers you *won't* pull: no spec table, no diagram, no tweaked glyph, no fact line, a different ending.
- [ ] Every hero is "headline left, object right, control strip below"
- [ ] Every section shares one skeleton (a headline column on the left, content on the right)
- [ ] Every headline is a two-part aphorism
- [ ] Sections alternate dark/light/dark/light
- [ ] A spec readout (small label over a number) under every visual
- [ ] **Infographic brand:** most sections are tables, ledgers, charts, or diagrams, with no image of desire
- [ ] Invented hyper-specific facts presented as real (frequencies, dates, test results) without a concept label
- [ ] The "tasteful" palette by reflex: warm off-white or near-black, one muted earthy accent, zero radius, small grotesk labels
- [ ] A giant wordmark filling the footer as the default ending
- [ ] The house hero: headline, one paragraph, one button, and a small grey fact line beside it
- [ ] Every section headline is a short declarative sentence with a full stop
- [ ] A hairline-ruled spec table (label, description, right-aligned value) as the default way to present anything
- [ ] Hands holding the product, shallow depth of field, warm light, as the default photograph
- [ ] Hyper-specific numbers in every line of microcopy (times, chamber numbers, minutes) until specificity becomes a tic
- [ ] **Costume:** the native material as theme-park decoration (grunge textures, ghost signs, stencils, period pastiche, a texture of the product behind the headline) instead of structure

---

## 16. Critique protocol

Screenshot at 1440 × 900 and 390 × 844, look, and fix. A screenshot is worth a thousand tokens of self-assessment. If the repo's `tools/slop-check.mjs` is available, run it on the page (`node tools/slop-check.mjs page.html`); it catches the mechanical tells, and you check the rest. It does not score beauty.

**The review is independent.** Hand the desktop first screen, the mobile first screen, and the desktop full page to a fresh agent with `tools/director-review.md`. Attach nothing else. That agent scores the page and the six quality marks in §2 step 12. Fix what they name, then re-screenshot and run the stranger test with another fresh agent (`tools/stranger-test.md`). A desirability score under 4 fails the page even when every box below is clear.

1. **Stranger test (run first):** show only the first screen, for five seconds, to someone with no context, or to a fresh agent given just the screenshot and no files. They must say what it is, who it's for, and what they'd click, and rate clarity 1–5. Below 4, fix the headline, support line, or image (§11.0) before anything else. Quote what confused them in the critique.
2. **Swap test:** put a competitor's logo on it. If it still works, specify more.
3. **Screenshot test:** what would a stranger screenshot? If nothing, add the moment of desire (§4).
4. **Thumbnail test:** at 300 px wide, the hero is recognizable, has one focal point, and isn't template-like.
5. **Squint test:** blur the page; one element dominates each viewport.
6. **Default test:** imagine the obvious version, then list three ways yours differs.
7. **Native-material test:** point to three decisions that came from the native-material list (§2), used as structure rather than costume.
8. **Skeleton test:** write each section's structure in three words. If more than half match, or the hero shares the body's structure, recompose.
9. **Read-aloud test:** every headline and button sounds like a smart insider. No banned phrases.
10. **Real-content test:** the longest name, 3 items vs. 9, a missing image, and +30% text length all survive.
11. **390 px test:** the headline, support line, and action are visible; no horizontal scroll; tap targets ≥ 44 px.
12. **Accessibility pass:** contrast, keyboard, and reduced motion.
13. **Side-by-side test:** put your page next to three real references, two from this industry and one gallery pick (Reference R7), at the same size. Compare both the hero and the whole page. If the repo's `tools/side-by-side.mjs` is available, use it (`node tools/side-by-side.mjs page.html <url> <url> <url>`). Assume yours is weaker until you can say where it isn't. Name **three concrete gaps** (type setting, image quality, spacing, detail, identity, what happens below the fold), fix them, and compare again.
14. **Accessory test:** remove the element you're least sure about. Keep it removed unless the page gets worse.

---

## 17. Output contract

**Before any direction**, write the reference notes and the three directions. **Before code**, write the Design Plan for the winner only.

```
REFERENCES SEEN
<3–5 sites actually screenshotted>
For each: what is excellent / principle borrowed / what would be wrong here

DIRECTIONS
<three directions, three different signature moves>
For each: move, moment of desire, type, color, hero composition, through-line
Scores (1–5): clarity, desirability, originality, fit, anti-slop risk
Winner:       <which, and why the other two lost>

DESIGN PLAN
Subject:            <what it is; assumptions marked (assumed)>
Audience & job:     <who, in what moment; the single verb>
Proof available:    <real proof, or "none, so no proof section">
Voice:              <3 adjectives + 1 anti-adjective>
Desire:             <what the visitor should feel in 3 seconds; the moment of desire>
Native material:    <≥ 8 nouns from the subject's world>
Signature move:     <one sentence, the winner from DIRECTIONS>
Through-line:       <how the idea shapes ≥ 3 sections, one line each>
Identity:           <wordmark approach; the owned device and where it appears; the image rule>
Hero composition:   <one of §7, and why>
References:         <the sites you screenshotted; the principle borrowed from each>
Type:               <families and roles; display size/weight/tracking/leading; body>
Color:              <4–6 named colors with hex/oklch and roles; background + reason>
Layout:             <grid, alignment, density; ASCII wireframe of the hero>
Sections:           <each section's skeleton in 3 words; show variety>
Shape & depth:      <radius family; borders vs. shadows>
Imagery:            <what's shown and at what level of §9; the art-direction brief>
Motion:             <the one orchestrated moment; feedback timing>
Copy:               <headline, support line, primary CTA; which words name the category in plain language>
Defaults rejected:  <≥ 3 obvious choices and what replaced each>
```

**Then build.** Use CSS custom properties for every token, with colors named after their sources.

**After building:**

```
CRITIQUE
Slop Index:          <score, with each tell and its justification>
Quality (director):  <art direction, originality, typography, imagery, composition, desirability, each 1–5>
Screenshot moment:   <what a stranger would screenshot>
Stranger test:       <a fresh viewer's words: what it is, who it's for, what they'd click; clarity 1–5>
Director:            <the three changes they asked for, and what you did>
Tests failed/fixed:  <from §16>
Reference gaps:      <the 3 gaps found side by side, which references, and what changed>
Removed accessory:   <what you cut>
Human must supply:   <real photos, real proof, brand fonts, real facts replacing concept data>
```

---

*Design is the sum of decisions. Slop is the sum of defaults. Make every decision on purpose, and make one thing beautiful.*
