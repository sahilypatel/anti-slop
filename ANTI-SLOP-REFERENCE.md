# ANTI-SLOP-REFERENCE.md

The deep reference for [ANTI-SLOP.md](ANTI-SLOP.md). The core file tells you what to do; this one shows the evidence and the options. Consult the section you need: the industry playbook for your subject (R5), typefaces (R6), and references to study (R7) are the most useful during a build.

## Contents

- [R1. Full benchmarks](#r1-full-benchmarks)
- [R2. Signature moves in depth](#r2-signature-moves-in-depth)
- [R3. Typography in depth](#r3-typography-in-depth)
- [R4. Color in depth](#r4-color-in-depth)
- [R5. Industry playbooks](#r5-industry-playbooks)
- [R6. Typefaces](#r6-typefaces)
- [R7. Reference library](#r7-reference-library)
- [R8. Starter tokens and craft CSS](#r8-starter-tokens-and-craft-css)
- [R9. Methodology](#r9-methodology)

---

## R1. Full benchmarks

Benchmarks from 519 desktop sites (1440 × 900) and 45 mobile sites (390 × 844). Where the 92 picks from design galleries (Siteinspire, Awwwards, Minimal Gallery, and the rest) differ from the broader set, both are shown. Use these as the *center of gravity*, not as a cage. Deviate on purpose.

### R1.1 Type, color, and surface

| Measure | Median | Spread | What it means |
|---|---|---|---|
| Hero headline size, desktop | **56 px** (3.9 vw) | middle 50%: 32–72 px | Big, not billboard. p90 is 96 px; huge type is a *deliberate* move, not the default. |
| Hero headline size, mobile | **42 px** (10.8 vw) | 36–51 px | Mobile heroes stay big. Don't shrink to 28 px. |
| Hero headline words | **5** | 3–8 | Long headlines are rare. |
| Hero weight (≥ 48 px) | **400** | 66% are ≤ 500 (galleries: 71%) | Regular is the single most common display weight. Bold display is a voice choice, not a default. |
| Hero tracking (≥ 48 px) | **−0.01 em** (galleries: **−0.02**) | 58% tightened (galleries: 69%) | The more design-led the site, the tighter the display type. |
| Hero line-height (≥ 48 px) | **1.04** (galleries: **1.0**) | 74% are ≤ 1.1 | Loose display leading reads amateur. |
| Hero alignment | **left** | 67% left / 32% centered | Center only with a reason (see core §7). |
| Hero in ALL CAPS | — | 11% | Caps is a voice (sport, aerospace, streetwear), not a default. |
| Type families per page | **2** | 59% use ≤ 2; 80% use ≤ 3 | |
| Distinct font sizes per page | **9** | 7–12 | Disciplined scales. |
| Share of text in uppercase | **1.4%** | 0–9% | Tracked-out caps labels everywhere is a tell. |
| Hero typeface is a common free default | — | **11%** | 89% use a licensed, custom, or distinctive face. See R6 for free faces with character. |
| Pages using a monospace face anywhere | — | 28% | 75% of dev-tool and SaaS sites, but only 12% of food, fashion, beauty, home, hospitality, culture, and studio sites. Outside technical subjects, mono-for-labels is a tell. |
| Body text size | **16 px** | 15–18 px | |
| Body line-height | **1.43** | 1.3–1.5 | |
| Body measure (chars/line) | **54** | 44–67 | Mobile: 39. |
| Dominant background | — | white 35% · tinted off-white 25% · tinted near-black 19% · pure black 12% · color field 9% | All are valid. Choose with a reason. |
| Saturated colors in the main palette | **1** | 0–2 | One accent. Neutrals do the work. |
| Elements with gradient backgrounds | **1** | 38% use **zero** (galleries: 46%) | |
| Elements with box-shadow | **2** | 55% use ≤ 2 | Depth comes from tone, borders, and imagery, not shadow soup. |
| Elements with backdrop blur | **0** | 57% use zero | Glassmorphism is a tell. |
| Pages containing any emoji | — | **11%** (galleries: 7%) | 89% of great sites use zero emoji. |
| Button corner radius | — | pill 28% · 1–4 px 21% · 0 px 21% · 5–8 px 17% · 9–16 px 9% · 17–30 px 5% | **The AI default (12–24 px "friendly rounded") is the rarest choice among great sites.** |
| Filled or outlined buttons in the first viewport | **1** | 0–3 | One primary action. |
| Page length | **7,500 px** (≈ 8 screens) | 4,700–10,400 px | |
| Words on page | **636** | 355–1,140 | Say less, better. |

**The most useful finding in the whole study: the more design-celebrated a site is, the more restrained it is.** Gallery picks tighten more headlines, use lighter display weights, use fewer gradients, and use fewer emoji than the broader set of good industry sites. Restraint is not a style; it's what quality converges on.

### R1.2 Page structure (4,046 sections from 432 pages)

Every page was split into its sections automatically and each section was classified. The classifier is heuristic, so treat these as approximate. They are directionally very clear.

| Measure | Value | What it means |
|---|---|---|
| Sections per page | **9** (middle 50%: 6–12) | |
| Pages with a standalone testimonial section | **20%** (software sites: 31%) | The "wall of five-star cards" is not standard practice. It's a template habit. |
| Pages with a standalone logo-wall section | **17%** (software: 24%) | Logos often sit inside the hero instead, which this count misses. They're common in B2B software when they're real. |
| Pages with an FAQ section | **16%** (software: 22%) | |
| Pages with a stats band | **12%** | "50+ · 98% · 10x" bands are rare on great sites. |
| Pages with pricing on the homepage | **5%** (software: 11%) | Pricing lives on its own page. |
| Pages with a closing CTA banner | **28%** | Most great pages just end with the footer. |
| Pages with at least one card grid | 69% | Cards are normal… |
| Pages where card grids are half or more of the body | **13%** | …but they almost never *are* the page. Median: 1 in 5 body sections. |
| Longest run of the same section type | **2** (34% of pages reach 3) | Great pages change structure from section to section. |
| Background changes between adjacent sections | **17%** of transitions (median) | Great pages mostly sit on **one continuous ground**. |
| Light ↔ dark switches per page | **1** (median); **49% never switch** | Strict dark/light banding is a template rhythm, not a design one. |

**AI pages include every proof section by default: logos, testimonials, stats, FAQ, pricing, and a closing CTA banner. Great pages pick the one or two their subject actually has.**

**The pattern behind the numbers:** great sites concentrate their boldness in one place (a typeface, a photograph, a product shot, a color field, an interaction) and keep everything else quiet, consistent, and precise. Slop spreads mild decoration everywhere: a gradient here, a glow there, a badge, a shadow, an emoji, an eyebrow, a counter.

---

---

## R2. Signature moves in depth

These are the ten moves that kept recurring across the best sites in every industry. Each needs a *reason* rooted in the subject.

### R2.1 The product is the hero
Show the real interface or object at real fidelity, big enough to read. No floating fragments, no fake dashboards with random charts.
*Refs:* Linear, Raycast, Granola, Oxide, Clerk, Zed, Tailwind, Ramp, Superhuman, Obsidian, Cosmos.
*Use when:* the product is visual and good. That covers most software.
*Dies when:* the UI is a generic mock with "Revenue +24%" charts, or it's tilted in 3D perspective with glow.

### R2.2 Type is the image
A single typographic statement at a scale that becomes architecture: cropped, full-bleed, set in a face with real character.
*Refs:* A24 (400 px Neue Montreal titles over film stills), Huxley, Muuto ("a season for gathering" at 170 px), mymind (140 px serif, tracking −0.06 em), Ballet national de Marseille, LED Boise (440 px condensed), Blond, Soft Labor, Moxie Theatre.
*Use when:* the brand has a voice and a typeface worth showing. Culture, fashion, agencies, editorial, events.
*Dies when:* the typeface is generic, or the giant word is the brand name for no reason ("BRICK" at 300 px says nothing).

### R2.3 The photograph
One extraordinary, art-directed image (real light, real people, real place) and almost nothing else.
*Refs:* Graza (hand + bottle), Cowboy (rider on a Paris street), Soho House (aerial of the house), Hay, Leica, Climeworks (forest, "We remove CO₂ from the air for good"), Six Senses, Bang & Olufsen, Sonos.
*Use when:* the subject is physical, experiential, or human.
*Dies when:* it's stock, AI-sheened, or a person smiling at a laptop.

### R2.4 The object system
A consistent material language for every visual: same material, light, angle, and color.
*Refs:* Teenage Engineering (white plaster relief objects in a grid), Isomorphic Labs (pastel molecular clouds), Oryzo (product as precise vector construction), Agrumea (jars as characters).
*Use when:* you have no photography but can define one coherent world.
*Dies when:* each section gets a different random 3D render.

### R2.5 The live demo / toy
The hero *does* the thing. You can type, drag, play, or watch the product work.
*Refs:* Cal.com (a live booking widget inside the headline), Ghostty (animated ASCII ghost), anime.js (its own engine running), Bruno Simon (drivable portfolio), Brilliant (interactive problem cards), Perplexity and OpenAI (the input box *is* the hero).
*Use when:* the product's magic is felt in seconds.
*Dies when:* it's a fake demo that loops a canned animation pretending to be interactive.

### R2.6 The document
The page reads like a beautifully set essay, catalogue, spec sheet, or index, not a marketing site.
*Refs:* Stripe Press, PlanetScale (dense monospace prose), Making Software, Are.na, Albers Foundation ("We exist to open eyes."), Ciechanowski, Paco Coursey, Emil Kowalski, Kinfolk.
*Use when:* the audience is sophisticated and the content is strong. Developers, publishers, institutions, personal sites.
*Dies when:* the writing is weak. This move exposes copy.

### R2.7 The index / archive
A grid or list of real things: work, products, issues, episodes. Density as confidence.
*Refs:* The Black Dial (watch archive grid), Pentagram, Under10Archive, Pudding (story tiles), Teenage Engineering, Stripe Press.
*Use when:* you have a body of work or a catalogue.
*Dies when:* there are six items, or they're placeholder cards.

### R2.8 Real data as the hero
A true number, with a unit, a comparison, and a footnote, set large.
*Refs:* Waymo ("82% fewer injury-causing crashes" against an average human driver over the same distance, with a footnote and a link to the data), Retro ("We're adding 10 years to healthy human lifespan"), Wise (live fee comparison), Function Health (lab test counts).
*Use when:* you have a real, surprising, verifiable number.
*Dies when:* it's "10x faster" with no baseline, or "50+ projects / 98% satisfaction."

### R2.9 The manifesto / voice
Copy carries the brand: a point of view in plain, specific, sometimes funny language.
*Refs:* mymind ("Remember everything. Organize nothing." and its *NO social features, NO ads* list), Oatly, Liquid Death, Convex ("ALL GAS NO BREAKAGES"), Ramp ("Time is money. Save both."), Monzo ("Spend your money on life, not your life on money").
*Use when:* the brand has an actual opinion.
*Dies when:* the "manifesto" is "We believe in a better tomorrow."

### R2.10 The color field
One owned color, flooded across whole sections, so the brand is recognizable from a thumbnail.
*Refs:* Wise (lime green, 800-weight caps), Muuto (forest green), Waymo (blue), Robinhood (black + acid), Mistral (orange/red pixel blocks), Moxie Theatre (pink), Sloshseltzer (pink + red).
*Use when:* the brand owns a color, or should.
*Dies when:* the color is Tailwind indigo-500 or a purple-to-blue gradient.

---

---

## R3. Typography in depth

Type is ~90% of most pages. It is where slop is most visible and where quality is cheapest to get.

### R3.1 Choosing typefaces

- **Use one family, or two that are clearly different** (sans + serif, grotesk + mono, display + text). 59% of great sites use ≤ 2 families. Never use two similar sans-serifs.
- **Pick from the subject, not from your habits.** What type already lives in this world? (See Step 2.) Then find the closest high-quality face.
- **89% of great hero headlines use a licensed, custom, or otherwise distinctive face.** The most common professional choices were Söhne, Suisse Intl, Neue Montreal, Neue Haas Grotesk/Helvetica Now, GT Walsheim/America/Super, ABC (Dinamo) faces, Canela, Tiempos, Financier, Signifier, Domaine, Editorial New, Reckless, Roobert, Saans, Messina, Riforma, and custom brand faces (Wise Sans, Monzo Sans, Mona Sans, Figma Sans, OpenAI Sans, Anthropic Serif).
- **Agents can't license fonts.** Use the free faces with character in [R6](#r6-typefaces). If the brief includes brand fonts, use them.
- **Overused defaults** (Inter as a display face, Space Grotesk, DM Sans, Plus Jakarta Sans, Poppins, Montserrat, Manrope, Outfit, Sora, Instrument Serif, Playfair Display, Fraunces, Cormorant, DM Serif Display, Clash Display, Bebas Neue, Cinzel) are allowed **only** with a written reason. Inter is fine for UI and body text; it is not a personality.
- Serif display for "luxury," mono for "tech," and rounded geometric for "friendly" are the three laziest mappings. Question them. The data agrees: only **~10%** of great heroes are serif (53 of 517). Editorial (6 of 16) and health (5 of 14) use them most; beauty (0 of 12), hospitality (0 of 12), fashion (3 of 19), and food (2 of 21) mostly don't.

### R3.2 Display settings (from the data)

| Display size | Tracking | Line-height | Typical weight |
|---|---|---|---|
| 32–48 px | 0 to −0.015 em | 1.15–1.2 | 400–700 |
| 48–72 px | −0.01 em (−0.025 tight) | 1.0–1.1 | 400–500 |
| 72–100 px | −0.015 em (−0.03 tight) | 1.0 | 300–500 |
| 100 px+ | −0.02 to −0.05 em | 0.85–1.0 | 300–500 (400 dominates) |
| ALL CAPS labels (11–14 px) | +0.04 to +0.08 em | 1.2 | 500 |

- **Weight:** default display to **400–500**. Bold or black display (700–900) is a loud-voice choice for sport, food, kids, punk, fintech-challenger, or poster aesthetics. Light (200–300) works for large serif and premium grotesks at 72 px+.
- **Serifs** generally need less negative tracking than grotesks (0 to −0.015 em).
- Use `text-wrap: balance` on headings so lines are even. Break lines **by meaning**, not by width: "Remember everything. / Organize nothing." Use `<br>` or `max-width` in `ch` to control it.
- **Never** put one word in italic or a different color as the "accent." (Exception: the brief's brand system does this deliberately, like Function Health's italic serif, and you are building *for that brand*.)

### R3.3 The scale

- **6–10 distinct sizes per page** (median 9). More means no system; fewer is fine for document-style sites.
- Ratios: **1.2–1.25** for product and UI-dense pages; **1.333–1.5** for brand and editorial. The hero may jump outside the scale (often 3–6× body).
- Fluid sizing with `clamp()`. A good default H1: `clamp(2.5rem, 1.6rem + 3.6vw, 6rem)` gives ~40 px at 390 px and ~77 px at 1440 px, which matches the measured medians.

### R3.4 Body text

- **16–18 px**, line-height **1.4–1.6** (sans ~1.45, serif ~1.55), measure **45–75 characters** (median 54). Constrain with `max-width: 65ch`.
- Secondary text is a **lighter weight of the same color family**, not light grey at 3:1 contrast. Body text must hit 4.5:1.
- Use one or two weights for body (400 + 500/600). Never use 300 for paragraph text on screens.
- Numerals: `font-variant-numeric: tabular-nums` in tables, prices, stats, and timers. Use oldstyle figures in editorial serif text if the face has them.

### R3.5 Labels, eyebrows, and small caps

- Eyebrows (tiny uppercase labels above headings) appear on a minority of great sites, and almost never above *every* section. Use one only if it carries information the heading doesn't (a date, an issue number, a category).
- Uppercase is 1.4% of text on the median great site. If more than ~10% of your text is uppercase, you're decorating.
- Monospace labels belong on developer or technical subjects. On a bakery site they're a costume.

---

---

## R4. Color in depth

### R4.1 Structure

- **One accent.** The median great site has one saturated color among its dominant colors; 75% have two or fewer. Neutrals carry 90% of the surface.
- Use the accent in **one of two ways**: *sparingly* (primary button, links, one highlight per screen) or *as a field* (flood entire sections, like Wise, Muuto, Waymo). Never sprinkle it across five unrelated places.
- **Tint the neutrals toward the brand hue.** Pure greys feel unconsidered. In OKLCH, give neutrals a chroma of 0.005–0.02 at the brand's hue angle.
- Build a ramp per color: background, surface, border (8–12% contrast against background), muted text, text, and the accent with its hover and pressed states.

### R4.2 Choosing the background

All five are legitimate. Pick with a reason:

| Background | Share | Fits |
|---|---|---|
| Pure white | 35% | Clinical, product-forward, high-volume commerce, institutions (Apple, Stripe, Notion, gov.uk). |
| Tinted off-white | 25% | Editorial, craft, wellness, books (Stripe Press, Kinfolk, Granola, Function). **Pick a tint from the subject, not #F4F1EA.** |
| Tinted near-black | 19% | Developer tools, pro software, cinema (Linear, Raycast, Oxide, Resend). |
| Pure black | 12% | Luxury, hardware, film, aerospace (Waymo, SpaceX, Boom, Teenage Engineering). |
| Color field | 9% | Brands that own a color (Wise, Muuto, Moxie, Mistral). Highest recall, highest risk. |

### R4.3 Deriving color from the subject

1. Collect five real-world color sources from the native material (a material, a place, a package, a uniform, a historic artifact).
2. Sample them. Pick one for the **base**, one for **ink**, one for the **accent**.
3. Adjust for contrast and screen vibrancy in OKLCH.
4. Name the colors after their sources (`--kiln`, `--mortar`, `--soot`), not after generic roles. It keeps you honest.

Example, brick: fired clay `#9E3B26`, under-fired clay `#C4693F`, lime mortar `#D8D2C4`, soot `#26201D`, sand `#E9E2D3`.

### R4.4 Color defaults to avoid (unless the brief demands them)

- Indigo/violet `#6366F1`/`#8B5CF6` primary, or a purple-to-blue gradient. The single biggest AI tell.
- Warm cream `#F4F1EA`-ish + high-contrast serif + terracotta `#D97757`-ish accent.
- Near-black + one acid-lime or electric-vermilion accent + mono labels.
- Mesh/aurora gradient blobs behind the hero.
- Neon glows and colored drop shadows on dark backgrounds.
- Rainbow gradient text.
- "Success green, warning amber, error red" used decoratively on a marketing page.

### R4.5 Dark mode done right

- Background is a tinted near-black (L ≈ 0.13–0.18 in OKLCH), not `#000`. Text is off-white (L ≈ 0.92–0.96), not `#FFF`.
- Show elevation with **lighter surfaces**, not shadows.
- Desaturate and lighten the accent slightly so it doesn't vibrate.
- Reduce font weight by one step for body text on dark (450 → 400) if the face supports it.

---

---

## R5. Industry playbooks

For each industry: what the best sites *show* as proof, the voice of their type and color, a hero move that works, and what to avoid. References are in [R7](#r7-reference-library). These are starting points; the subject still decides.

**Developer tools and infrastructure.** *Show:* real UI, real code, real terminal output, latency numbers. *Type:* precise grotesk + a good mono (used for code, not decoration). *Color:* tinted near-black or white; one accent. *Hero:* product-as-hero or live demo; `npm install` lines are allowed. *Avoid:* glowing gradient orbs, fake dashboards, "AI-powered" in every line. *Refs:* Linear, Vercel, Resend, Oxide, PlanetScale, Raycast, Supabase, Clerk, Zed, Ghostty, Bun.

**AI products and labs.** *Show:* the model working on a real task, real outputs, research papers. *Type:* editorial serif or a refined grotesk; confident restraint. *Color:* warm neutrals or stark white; the best avoid the "AI purple" entirely. *Hero:* the input box, a real output, or a calm statement of purpose. *Avoid:* neural-network wallpapers, glowing brains, sparkle icons, "unlock the power of AI." *Refs:* Anthropic, Perplexity, Granola, Harvey, Mistral, Krea, ElevenLabs, Runway, Cognition.

**Productivity and collaboration.** *Show:* the real app in use, with realistic content. *Type:* one strong family; a serif for warmth works (Granola, Craft). *Color:* light, calm, one accent. *Hero:* product shot at legible scale, or one sharp line (Obsidian: "Sharpen your thinking."). *Avoid:* floating UI fragments at 45°, emoji-heavy mocks. *Refs:* Notion, Figma, Framer, Granola, Superhuman, Obsidian, mymind, Things, Are.na.

**Fintech and banking.** *Show:* the card, the app, real fees and rates, regulation and protection lines. *Type:* confident grotesk; challenger brands go heavy (Wise 800, Monzo 800); premium goes serif (Robinhood's Martina Plantijn). *Color:* an owned color field or black + one acid accent. *Hero:* a sharp money line ("Time is money. Save both.") + the product. *Avoid:* fake growth charts, gold coins, handshake photos, "secure" padlock icons. *Refs:* Ramp, Mercury, Wise, Monzo, Robinhood, Column, Brex, Griffin, Stripe.

**Enterprise B2B.** *Show:* the product doing the one job, customer outcomes with real numbers. *Type:* disciplined grotesk, clear hierarchy. *Color:* white or tinted neutral + one brand color. *Hero:* the job in one line + real UI. *Avoid:* "Solutions" mega-menus mirrored into the page, abstract network graphics. *Refs:* Intercom, Attio, Retool, Watershed, Rippling, Deel, Plaid, Datadog.

**Consumer hardware.** *Show:* the object, photographed like a hero, then details and materials. *Type:* neutral, precise, often the brand's own face; let the product talk. *Color:* the product's own colors on white or black. *Hero:* one object, one line, one action. *Avoid:* exploded-view clichés without reason, spec tables before desire. *Refs:* Apple, Teenage Engineering, Nothing, Leica, Oura, Sonos, Bang & Olufsen, Daylight, Analogue.

**Automotive and mobility.** *Show:* the vehicle in real environments, film, the experience of riding. *Type:* wide or precise grotesk, big and calm. *Color:* black or environmental photography. *Hero:* full-bleed photo or film + a two-word line ("Hail. Exhale."). *Avoid:* speed lines, chrome text. *Refs:* Waymo, Rivian, Porsche, Cowboy, Polestar.

**Aerospace, defense, industrial.** *Show:* real hardware, real facilities, missions. *Type:* technical grotesk or DIN-like, often uppercase. *Color:* black, white, one signal color. *Hero:* the machine at scale. *Avoid:* sci-fi HUD overlays, lens flares. *Refs:* SpaceX, Anduril, Varda, Hadrian, Relativity, Boom.

**Fashion and luxury.** *Show:* the clothes on bodies, editorial photography, the collection. *Type:* the house's wordmark + a quiet grotesk (only 3 of 19 fashion heroes were serif); tiny UI text. *Color:* white or the photography. *Hero:* the image, the wordmark, nearly nothing else. *Avoid:* "timeless elegance," gold gradients, script fonts. *Refs:* Acne Studios, Loewe, Our Legacy, Totême, Jacquemus, Aesop, SSENSE.

**Beauty and skincare.** *Show:* texture, ingredient, skin, the object. *Type:* clean grotesk or brand-specific; Le Labo's typewriter-ish label voice. *Color:* product colors, soft neutrals. *Hero:* product + texture macro. *Avoid:* "glow" gradients, sparkles, lab-coat stock imagery. *Refs:* Glossier, Le Labo, Byredo, Rhode, Aesop, Augustinus Bader.

**Food, beverage, CPG.** *Show:* the product, the pour, the people, the ingredients, the packaging. *Type:* loud and characterful (Graza's condensed Garamond, Olipop's Windsor, Oatly's handwriting). *Color:* the packaging palette, unapologetically. *Hero:* hand + product photography, or a voice-led manifesto. *Avoid:* generic "fresh & healthy" greens, splash renders. *Refs:* Graza, Oatly, Liquid Death, Fishwife, Olipop, Diaspora Co., Brightland, Sloshseltzer, Agrumea.

**Hospitality, travel, restaurants.** *Show:* the place, the light, the food, the room. *Type:* an elegant grotesk first (0 of 12 hospitality heroes were serif); a restrained serif only with a reason; small UI. *Color:* from the place. *Hero:* one breathtaking photograph or film + booking. *Avoid:* carousels of five stock images, "experience luxury." *Refs:* Aman, Soho House, Noma, Six Senses, Airbnb, Tacaloa.

**Home and furniture.** *Show:* the object in a real room, then the object alone. *Type:* calm grotesk; sometimes a big lowercase display (Muuto). *Color:* material colors; one seasonal field. *Hero:* styled room photograph. *Avoid:* 3D-rendered sofas in white voids. *Refs:* Hay, Muuto, Floyd, USM, Vitra, Made by Husk.

**Editorial and media.** *Show:* the stories. *Type:* strong headline serif + workhorse text; a real masthead. *Color:* paper and ink, one accent. *Hero:* the lead story. *Avoid:* "blog" cards with gradient thumbnails. *Refs:* The Verge, Kinfolk, Monocle, The New Yorker, The Pudding, Semafor, It's Nice That.

**Agencies, studios, portfolios.** *Show:* the work, large, immediately. *Type:* a typeface that *is* the studio's identity. *Color:* the work provides it. *Hero:* the work, or a one-sentence positioning in big type. *Avoid:* "We craft digital experiences," custom cursors as the main idea, 3-second preloaders. *Refs:* Pentagram, Collins, Wedge, Made Thought, Manual, Metalab, Basic/Dept, Area 17.

**Health, wellness, medical.** *Show:* real clinicians, real tests, real outcomes, price transparency. *Type:* warm serif or humane grotesk. *Color:* warm neutrals; skip clinical blue unless you mean hospital. *Hero:* a plain promise ("Check your health.") + human photography. *Avoid:* stethoscope stock, DNA helix wallpaper, fake doctor endorsements. *Refs:* Function Health, Levels, One Medical, Eight Sleep, Parsley Health.

**Climate and energy.** *Show:* the physical work (plants, machines, land), real tonnage, real sites. *Type:* confident, often large serif or grotesk. *Color:* from the landscape. *Hero:* the machine or the landscape + a literal mission line. *Avoid:* green leaves on white, globe icons, "for a better tomorrow." *Refs:* Climeworks, Heirloom, Watershed, Patch, Form Energy.

**Biotech and science.** *Show:* the science (structures, data, lab work), the people, the papers. *Type:* precise grotesk, light weights at large sizes. *Color:* black, white, or one scientific palette. *Hero:* the mission as a falsifiable claim ("Solve all disease"). *Avoid:* glowing DNA, molecule clip art. *Refs:* Retro, Isomorphic Labs, Neuralink, Arc Institute, Ginkgo.

**Education.** *Show:* the learning experience itself, interactive where possible. *Type:* friendly but not childish. *Color:* bright brand color for consumer; calm for professional. *Hero:* a real problem, card, or lesson the visitor can try. *Avoid:* graduation caps, lightbulbs, stock students. *Refs:* Brilliant, Duolingo, Ciechanowski, Maven.

**Culture, entertainment, museums.** *Show:* the films, the art, the shows. *Type:* huge, owned, editorial. *Color:* from the work. *Hero:* the current thing, full-bleed, title over image. *Avoid:* generic "Explore our collection." *Refs:* A24, MUBI, Getty, Tate, Criterion, Moxie Theatre, Ballet de Marseille.

**Crypto and web3.** *Show:* the product working, real volumes. *Type:* custom or confident grotesk. *Color:* one owned color, not the purple-cyan neon default. *Hero:* the app. *Avoid:* coins, chains, "decentralized future," holographic gradients. *Refs:* Phantom, Uniswap, Rainbow, Optimism.

**Public sector and nonprofits.** *Show:* the service or the cause, plainly. *Type:* highly legible; GOV.UK's Transport is the gold standard of utility. *Color:* accessible contrast first. *Hero:* the task ("Find government services") or the human story. *Avoid:* decoration of any kind. *Refs:* GOV.UK, Wikipedia, Mozilla, charity: water.

**Personal sites.** *Show:* the person's work and thinking. *Type:* one beautiful face set well. *Color:* minimal. *Hero:* a sentence that only you could write. *Avoid:* "Hi, I'm X 👋 a passionate developer." *Refs:* Rauno Freiberg, Emil Kowalski, Paco Coursey, Maggie Appleton, Josh Comeau, Jhey Tompkins.

**Architecture and real estate.** *Show:* the buildings, photographed properly, and the drawings. *Type:* Swiss grotesk or refined serif; small. *Color:* materials. *Hero:* one building image. *Avoid:* renders with lens flare, "Luxury living redefined." *Refs:* Snøhetta, PDA Architecture, Floema, Conwest, Maison Intégré.

---

---

## R6. Typefaces

All free for commercial use at time of writing (check licenses). Sources: [Google Fonts](https://fonts.google.com), [Fontshare](https://www.fontshare.com), [Velvetyne](https://velvetyne.fr), [Collletttivo](https://www.collletttivo.it), [uncut.wtf](https://uncut.wtf) (curated free fonts), [GitHub Fonts](https://github.com/github/mona-sans) (Mona Sans, Hubot Sans, Monaspace).

Choose by **voice and subject**, not by popularity.

| Voice | Faces with character |
|---|---|
| **Swiss / neutral-precise** (infra, architecture, institutions) | Instrument Sans · Schibsted Grotesk · Hanken Grotesk · Host Grotesk · Switzer (Fontshare) · Public Sans · Albert Sans · Mona Sans |
| **Grotesk with personality** (consumer, brand, studios) | Bricolage Grotesque · Familjen Grotesk · Cabinet Grotesk (Fontshare) · Darker Grotesque · Funnel Display · Hubot Sans · Syne · Unbounded |
| **Condensed / loud** (sport, food, events, posters) | Big Shoulders Display · Archivo (width axis to 62) · Sofia Sans Extra Condensed · Barlow Condensed · League Gothic · Antonio · Anton · Tanker (Fontshare) |
| **Geometric / friendly** (education, kids, consumer apps) | Figtree · Lexend · Rethink Sans · Wix Madefor Display · General Sans (Fontshare) · Chillax (Fontshare) |
| **Text serif / editorial** (publishing, research, essays) | Newsreader · Literata · Source Serif 4 · Spectral · Crimson Pro · EB Garamond · Libre Caslon Text · Petrona · Besley · Brygada 1918 |
| **Display serif with character** (brand, culture, hospitality) | Gloock · Young Serif · Bodoni Moda · Libre Bodoni · Ibarra Real Nova · Gambetta · Zodiak · Erode · Sentient · Boska · Bespoke Serif (the last six are on Fontshare) |
| **Monospace** (developer, technical, data) | JetBrains Mono · IBM Plex Mono · Martian Mono · Departure Mono · Commit Mono · Fragment Mono · Spline Sans Mono · Azeret Mono · Red Hat Mono · Monaspace |
| **Pixel / retro** (games, playful tech) | Departure Mono · Silkscreen · Pixelify Sans · Jersey 10 · Tiny5 · VT323 |
| **Variable and expressive** | Roboto Flex (width, grade) · Anybody (width 50–150) · Recursive (casual and mono axes) · Bricolage Grotesque (optical size, width) |
| **Superfamilies** (one family, many voices) | IBM Plex (Sans, Serif, Mono, Condensed) · Source (Sans, Serif, Code) · Atkinson Hyperlegible (Next, Mono) · Monaspace |

**Pairing rules:**
- Pair by **contrast of structure**, not similarity: grotesk + text serif, condensed display + neutral sans, serif display + mono for data.
- Or use a **superfamily** (IBM Plex Serif for display with Plex Sans for UI, as Railway and Zed do).
- Display faces need tight settings (R3, display settings). Text faces need room (R3, body text).

**Overused by AI tools** (allowed only with a written reason): Inter as display · Space Grotesk · DM Sans · Plus Jakarta Sans · Poppins · Montserrat · Outfit · Manrope · Sora · Instrument Serif · Playfair Display · Fraunces · Cormorant · DM Serif Display · Clash Display · Satoshi · Bebas Neue · Cinzel · Geist as a "neutral modern" default.

---

---

## R7. Reference library

Every site here was captured and measured for this file. Study the **principle** (why it works for its subject), never copy the surface.

**Dev tools and infrastructure:** [Linear](https://linear.app) · [Vercel](https://vercel.com) · [Stripe](https://stripe.com) · [Raycast](https://www.raycast.com) · [Resend](https://resend.com) · [Oxide](https://oxide.computer) · [PlanetScale](https://planetscale.com) · [Supabase](https://supabase.com) · [Clerk](https://clerk.com) · [Railway](https://railway.com) · [Zed](https://zed.dev) · [Ghostty](https://ghostty.org) · [Bun](https://bun.sh) · [Tailwind CSS](https://tailwindcss.com) · [Convex](https://www.convex.dev) · [Fly.io](https://fly.io) · [PostHog](https://posthog.com) · [Baseten](https://www.baseten.co) · [Cloudflare](https://www.cloudflare.com) · [fal](https://fal.ai) · [Laravel](https://laravel.com)

**AI:** [Anthropic](https://www.anthropic.com) · [Perplexity](https://www.perplexity.ai) · [Granola](https://www.granola.ai) · [Harvey](https://www.harvey.ai) · [Mistral](https://mistral.ai) · [Krea](https://www.krea.ai) · [ElevenLabs](https://elevenlabs.io) · [Runway](https://runwayml.com) · [Cognition](https://www.cognition.ai)

**Productivity:** [Notion](https://www.notion.com) · [Figma](https://www.figma.com) · [Framer](https://www.framer.com) · [Obsidian](https://obsidian.md) · [mymind](https://mymind.com) · [Superhuman](https://superhuman.com) · [Craft](https://www.craft.do) · [Things](https://culturedcode.com/things/) · [Are.na](https://www.are.na) · [Cal.com](https://cal.com) · [Cosmos](https://www.cosmos.so) · [Paper](https://paper.design)

**Fintech:** [Ramp](https://ramp.com) · [Mercury](https://mercury.com) · [Wise](https://wise.com) · [Monzo](https://monzo.com) · [Robinhood](https://robinhood.com) · [Column](https://www.column.com) · [Brex](https://www.brex.com) · [Griffin](https://www.griffin.com) · [Apple Card](https://www.apple.com/apple-card/) · [Stripe Press](https://press.stripe.com)

**Enterprise:** [Intercom](https://www.intercom.com) · [Attio](https://www.attio.com) · [Retool](https://www.retool.com) · [Watershed](https://watershed.com) · [Plaid](https://www.plaid.com) · [Rippling](https://www.rippling.com) · [Gusto](https://www.gusto.com) · [Deel](https://www.deel.com) · [Span](https://www.span.app)

**Hardware:** [Apple](https://www.apple.com) · [Teenage Engineering](https://teenage.engineering) · [Nothing](https://nothing.tech) · [Leica](https://leica-camera.com) · [Oura](https://ouraring.com) · [Sonos](https://www.sonos.com) · [Bang & Olufsen](https://www.bang-olufsen.com) · [Daylight](https://daylightcomputer.com) · [Analogue](https://analogue.co)

**Mobility:** [Waymo](https://waymo.com) · [Rivian](https://rivian.com) · [Porsche](https://www.porsche.com) · [Cowboy](https://www.cowboy.com) · [Polestar](https://www.polestar.com)

**Aerospace and industrial:** [SpaceX](https://www.spacex.com) · [Anduril](https://www.anduril.com) · [Varda](https://www.varda.com) · [Hadrian](https://www.hadrian.co) · [Relativity](https://www.relativityspace.com) · [Boom](https://boomsupersonic.com) · [Terminal Industries](https://terminal-industries.com)

**Fashion and beauty:** [Acne Studios](https://www.acnestudios.com) · [Loewe](https://www.loewe.com) · [Our Legacy](https://www.ourlegacy.com) · [Totême](https://www.toteme-studio.com) · [On](https://www.on.com) · [Glossier](https://www.glossier.com) · [Le Labo](https://www.lelabofragrances.com) · [Byredo](https://www.byredo.com) · [Rhode](https://www.rhodeskin.com)

**Food and beverage:** [Graza](https://www.graza.co) · [Oatly](https://www.oatly.com) · [Liquid Death](https://liquiddeath.com) · [Fishwife](https://eatfishwife.com) · [Olipop](https://drinkolipop.com) · [Diaspora Co.](https://www.diasporaco.com) · [Brightland](https://www.brightland.co) · [Slosh](https://sloshseltzer.com) · [Agrumea](https://www.agrumeafarm.it) · [Delta Cafés](https://deltacafes.com) · [Tacaloa](https://www.tacaloa.com)

**Hospitality:** [Aman](https://www.aman.com) · [Soho House](https://www.sohohouse.com) · [Noma](https://noma.dk) · [Six Senses](https://www.sixsenses.com) · [Airbnb](https://www.airbnb.com)

**Home:** [Hay](https://www.hay.com) · [Muuto](https://www.muuto.com) · [Floyd](https://floydhome.com) · [USM](https://www.usm.com) · [Made by Husk](https://www.madebyhusk.com) · [Floema](https://www.floema.com)

**Editorial:** [The Verge](https://www.theverge.com) · [Kinfolk](https://www.kinfolk.com) · [Monocle](https://monocle.com) · [The New Yorker](https://www.newyorker.com) · [The Pudding](https://pudding.cool) · [Semafor](https://www.semafor.com) · [It's Nice That](https://www.itsnicethat.com) · [Soft Labor](https://www.softlabor.biz) · [Making Software](https://www.makingsoftware.com)

**Studios:** [Pentagram](https://www.pentagram.com) · [Collins](https://www.wearecollins.com) · [Wedge](https://www.wedge.work) · [Made Thought](https://www.madethought.com) · [Manual](https://www.manualcreative.com) · [Metalab](https://www.metalab.com) · [Basic/Dept](https://www.basicagency.com) · [Area 17](https://www.area17.com) · [Blond](https://blond.cc) · [Work & Co](https://work.co) · [Hello Hello](https://www.hellohello.is) · [Oblik](https://oblikworks.com)

**Health:** [Function Health](https://www.functionhealth.com) · [Levels](https://www.levels.com) · [One Medical](https://www.onemedical.com) · [Eight Sleep](https://www.eightsleep.com) · [Parsley Health](https://www.parsleyhealth.com) · [Thatch](https://thatch.com)

**Climate:** [Climeworks](https://climeworks.com) · [Heirloom](https://www.heirloomcarbon.com) · [Watershed](https://watershed.com) · [Patch](https://www.patch.io) · [Form Energy](https://www.formenergy.com)

**Science:** [Retro Biosciences](https://www.retro.bio) · [Isomorphic Labs](https://www.isomorphiclabs.com) · [Neuralink](https://neuralink.com) · [Arc Institute](https://arcinstitute.org) · [Ginkgo](https://www.ginkgobioworks.com)

**Education:** [Brilliant](https://brilliant.org) · [Duolingo](https://www.duolingo.com) · [Bartosz Ciechanowski](https://ciechanow.ski) · [Maven](https://maven.com)

**Culture:** [A24](https://a24films.com) · [MUBI](https://mubi.com) · [Getty](https://www.getty.edu) · [Tate](https://www.tate.org.uk) · [Moxie Theatre](https://moxietheatre.com) · [Ballet national de Marseille](https://www.ballet-de-marseille.com) · [Albers Foundation](https://www.albersfoundation.org) · [Siena Film](https://siena.film) · [Ableton](https://www.ableton.com)

**Crypto:** [Phantom](https://phantom.com) · [Uniswap](https://uniswap.org) · [Rainbow](https://rainbow.me) · [Optimism](https://optimism.io)

**Civic:** [GOV.UK](https://www.gov.uk) · [Wikipedia](https://www.wikipedia.org) · [Mozilla](https://www.mozilla.org) · [charity: water](https://www.charitywater.org)

**Personal:** [Rauno Freiberg](https://rauno.me) · [Emil Kowalski](https://emilkowal.ski) · [Paco Coursey](https://paco.me) · [Maggie Appleton](https://maggieappleton.com) · [Josh Comeau](https://www.joshwcomeau.com) · [Jhey Tompkins](https://jhey.dev)

**Type foundries (study how type people present type):** [Klim](https://klim.co.nz) · [Grilli Type](https://www.grillitype.com) · [Pangram Pangram](https://pangrampangram.com) · [Commercial Type](https://commercialtype.com) · [Counter-Forms](https://counter-forms.com) · [Inter](https://rsms.me/inter/)

**Galleries to keep studying:** [Siteinspire](https://www.siteinspire.com) · [Godly](https://godly.website) · [Awwwards](https://www.awwwards.com/websites/sites_of_the_day/) · [Minimal Gallery](https://minimal.gallery) · [Land-book](https://land-book.com) · [Lapa Ninja](https://www.lapa.ninja) · [Httpster](https://httpster.net) · [Hoverstat.es](https://www.hoverstat.es) · [Saaspo](https://saaspo.com) · [Dark Mode Design](https://www.darkmodedesign.com) · [The FWA](https://thefwa.com) · [One Page Love](https://onepagelove.com) · [Typewolf](https://www.typewolf.com/site-of-the-day) · [Fonts In Use](https://fontsinuse.com) · [Footer.design](https://www.footer.design) · [Navbar Gallery](https://www.navbar.gallery) · [Mobbin](https://mobbin.com)

---

---

## R8. Starter tokens and craft CSS

A skeleton, not a theme. Replace every value with choices from your Design Plan.

```css
:root {
  /* Color: named after sources in the subject's world, not roles */
  --paper:  oklch(0.97 0.008 75);   /* base */
  --ink:    oklch(0.22 0.012 40);   /* text */
  --muted:  oklch(0.46 0.012 40);   /* secondary text, ≥4.5:1 on --paper */
  --rule:   oklch(0.88 0.010 60);   /* hairlines */
  --accent: oklch(0.52 0.150 35);   /* one accent */
  --on-accent: oklch(0.98 0.005 75);

  /* Type */
  --font-display: "Your Display", ui-sans-serif, system-ui, sans-serif;
  --font-text:    "Your Text", ui-sans-serif, system-ui, sans-serif;
  --step--1: clamp(0.83rem, 0.80rem + 0.15vw, 0.90rem);
  --step-0:  clamp(1.00rem, 0.96rem + 0.20vw, 1.125rem);
  --step-1:  clamp(1.25rem, 1.15rem + 0.45vw, 1.50rem);
  --step-2:  clamp(1.56rem, 1.38rem + 0.90vw, 2.25rem);
  --step-3:  clamp(1.95rem, 1.60rem + 1.70vw, 3.25rem);
  --step-hero: clamp(2.5rem, 1.6rem + 3.6vw, 6rem);  /* ≈40px @390, ≈77px @1440 */

  /* Space: 4px base */
  --s-1: 4px;  --s-2: 8px;  --s-3: 12px; --s-4: 16px; --s-5: 24px;
  --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px; --s-10: 128px;
  --section: clamp(64px, 6vw + 40px, 160px);
  --gutter:  clamp(20px, 2vw, 32px);
  --margin:  clamp(20px, 5vw, 80px);
  --max:     1320px;

  /* Shape: pick ONE family */
  --radius: 2px;
  --border: 1px solid var(--rule);

  /* Motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --t-fast: 160ms;
  --t-med: 280ms;
  --t-slow: 600ms;
}

html { color: var(--ink); background: var(--paper); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
body { font: 400 var(--step-0)/1.5 var(--font-text); font-kerning: normal; }

h1, h2, h3 { font-family: var(--font-display); text-wrap: balance; }
h1 { font-size: var(--step-hero); font-weight: 450; line-height: 1; letter-spacing: -0.025em; }
h2 { font-size: var(--step-3); font-weight: 450; line-height: 1.05; letter-spacing: -0.015em; }
p  { max-width: 65ch; text-wrap: pretty; }

.num, table, .price { font-variant-numeric: tabular-nums; }
a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
::selection { background: var(--accent); color: var(--on-accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

---

---

## R9. Methodology

- **Sample.** 573 sites attempted, 519 measured cleanly at 1440 × 900 across 34 categories: dev tools, AI, productivity, consumer apps, fintech, enterprise, hardware, robotics, mobility, aerospace and industrial, fashion, beauty, food and beverage, hospitality, home, architecture, editorial, studios, health, climate, science, education, culture and games, music and audio, crypto, retail, civic and nonprofit, type foundries, and personal sites, plus 92 current featured picks from Siteinspire, Awwwards (Sites of the Day and of the Month), Minimal Gallery, Httpster, Hoverstat.es, Saaspo, Land-book, Lapa Ninja, Dark Mode Design, and The FWA. Another 45 exemplars were captured at 390 × 844 on a mobile user agent. Twenty-three galleries were rendered and their listings reviewed.
- **Capture.** Playwright, six browser instances in parallel, with analytics, consent scripts, and video blocked for speed. Each page was scrolled top to bottom to trigger lazy content, then a full-page screenshot (up to 16,000 px) and a first-viewport capture were taken. Sites that blocked automation or needed a GPU for WebGL were retried in real Google Chrome.
- **Measurement.** Computed styles for every visible text node (family, size, weight, tracking, leading, transform, color), weighted by character count; the largest text in the first viewport as the hero; paragraph measure; area-weighted backgrounds; counts of gradients, shadows, backdrop filters, borders, and emoji; button radii and labels; page length and word count.
- **Sections.** Each page's DOM was walked to find full-width blocks (splitting wrappers, treating overlapping layers and carousels as one block), giving 4,046 sections from 432 pages. Each section was classified (hero, card grid, media, text-led, testimonial, logos, stats, FAQ, pricing, CTA, footer) from its structure and content, and section crops were reviewed side by side by type.
- **Review.** Heroes, full pages, and section-type contact sheets were reviewed by eye. The tells in the core Slop Index (§15) were named by comparing against publicly shared outputs from a recent "design taste" AI model, and the second-order tells came from testing this file on agents with the same prompts.
- **Limits.** About 50 sites (mostly luxury fashion and large retail behind bot protection) could not be captured. Hero detection picks the largest text in the first viewport, which is occasionally a promo banner. The section classifier is heuristic: it undercounts logo rows that live inside the hero, and some lazy-loaded sections render blank in crops. Treat the numbers as strong central tendencies, not laws. The point is not to average the best sites; it is to learn **which defaults they refuse**.

---
