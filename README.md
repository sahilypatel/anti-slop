# ANTI-SLOP.md

**One markdown file that makes your AI agent stop designing slop.**

Every AI-generated landing page looks the same: cream background, serif headline with one italic word, a tracked-caps eyebrow, a row of four stats, three rounded cards, five-star reviews nobody wrote, and "→" on every button.

`ANTI-SLOP.md` is a design operating manual for Claude, Cursor, Codex, or any coding agent. It doesn't hand the model a style to copy. It makes the model **design from the subject**, **make one thing beautiful**, and **refuse the defaults** that make AI pages look AI.

![Four landing pages built by an agent following ANTI-SLOP.md](examples/grid.jpg)

*Four one-line prompts. Only `ANTI-SLOP.md` as design guidance. No hand edits to the code; one generated photo was regenerated to remove an AI tell, noted in that example's Design Plan.*

---

## Without the file vs. with it

Same one-line brief, same model, same screenshot-and-critique loop. The only difference is the file.

![Dental clinic, without vs. with ANTI-SLOP.md](examples/compare/dental.jpg)
![Brick, without vs. with ANTI-SLOP.md](examples/compare/brick.jpg)
![Luxury lighter, without vs. with ANTI-SLOP.md](examples/compare/lighter.jpg)
![Gradient pack, without vs. with ANTI-SLOP.md](examples/compare/gradient-pack.jpg)

Without the file, a strong model still makes pages that look polished. It also makes the **same** page every time, and it fabricates trust:

- An italic "accent" word in the headline in three of four pages ("Fire, with *manners*", "The dentist you'll stop *putting off*", "Eighty gradients, mixed *slowly*"), then again in nearly every section title.
- Tracked-caps eyebrows with middle dots ("MAISON TISON · PARIS · SINCE 1931"), a four-stat strip under the hero, "→" on the buttons.
- **Invented proof:** "4.9 ★ from 1,240 Google reviews," five-star testimonials, and AI-generated faces presented as the clinic's real dentists.

| Brief | Mechanical tells without the file | With the file |
|---|---|---|
| "landing page for a dental clinic" | 4 | **0** |
| "brick landing page, color red, 3d" | 4 | **0** |
| "design a landing page for a luxury lighter brand" | 3 | **0** |
| "build a landing page for a gradient pack" | 7 | **1** (the 48 gradients it sells) |

*Counted by [`tools/slop-check.mjs`](tools/slop-check.mjs). For calibration: Aesop and Teenage Engineering score 0; Linear, Stripe, and Apple score 6–7. The checker measures defaultness, not quality. Those brands invented the patterns AI now copies, and they have the equity to carry them. Your new product doesn't.*

How the test was run: each build was done by a fresh agent with no other context. Both arms got the verbatim brief, permission to use image tools, and at least two rounds of screenshot critique. The "with" arm also got the file and was told the client wants art-directed imagery. Everything is in [`examples/`](examples/) and [`examples/without-the-file/`](examples/without-the-file/), including each agent's Design Plan and self-critique.

---

## What makes it different

**It's measured, not vibed.** I captured **519 of the best websites on the internet**, end to end, across **34 categories** (dev tools to fashion, fintech to robotics, restaurants to research labs), plus the current picks from **23 design galleries** (Siteinspire, Awwwards, Godly, Minimal Gallery, Land-book, Httpster, and more). Every page was split into its sections (**4,046 sections**), and every computed style was extracted. Where the file gives a number, it comes from that data.

Some things the data says that AI tools get wrong:

| AI default | What great sites actually do |
|---|---|
| Bold, bubbly headlines | The most common display weight is **400**. Two-thirds of large headlines are **≤ 500**. |
| An elegant serif whenever the brief says "premium" | Only **~10%** of great heroes are serif. Beauty 0 of 12, hospitality 0 of 12, fashion 3 of 19. |
| `rounded-2xl` on everything | 12–30 px corners are the **rarest** radius choice (14%). Pros go sharp, precise, or full pill. |
| Gradients, glows, glass | 38% use **zero** gradients. 57% use **zero** backdrop blur. **89% use zero emoji.** |
| Logos + testimonials + stats + FAQ + pricing + CTA banner | Each is on a **minority** of great pages: testimonials 20%, logo walls 17%, FAQ 16%, stats 12%, pricing 5%. |
| Dark section, light section, dark section… | **Half of great pages never switch** between light and dark. |
| Inter / Space Grotesk / Playfair | **89%** of great heroes use a distinctive or licensed face. The file lists free ones with character. |

And the finding that ties it together: **the more design-celebrated a site is, the more restrained it is.**

**It's a process, not a mood board.** The agent must interrogate the brief, mine the subject's native material (its artifacts, materials, typography, structures, language), pick one signature move and carry it through the whole page, choose the one moment someone would screenshot, draw an identity, and write a Design Plan listing **the defaults it rejected**. Only then does it build, screenshot, put its page **side by side with real reference sites**, and critique against a 59-point **Slop Index**.

**It asks for desire, not just correctness.** Removing slop isn't enough; a page can be specific, honest, and cold. The file requires one moment of pure desire per page, calibrates image vs. information by category (luxury is ~70% sensory), and sets a craft bar for photography, generated images, and real 3D.

**It catches its own failure modes.** Early versions produced pages that were "tasteful" in the same way every time: headline left and object right, dark bands, aphorisms, spec readouts, and light serifs. So the file names that **second-order slop** too, with tests that catch it.

---

## Quick start

**Any agent.** Put `ANTI-SLOP.md` and `ANTI-SLOP-REFERENCE.md` in your repo root and say:

```
Read ANTI-SLOP.md and follow its process exactly. Output the Design Plan before writing code.
```

**Cursor.** Copy both `.md` files to your repo root and `integrations/cursor/anti-slop.mdc` to `.cursor/rules/`.

**Claude Code / agent skills.** Create a skill folder with both files:

```bash
mkdir -p ~/.claude/skills/anti-slop
cp integrations/skill/SKILL.md ANTI-SLOP.md ANTI-SLOP-REFERENCE.md ~/.claude/skills/anti-slop/
```

**AGENTS.md / CLAUDE.md.** Add one line:

```
Before any UI or visual design work, read ANTI-SLOP.md and follow its process. Never ship with a Slop Index above 0 in the hero or above 3 overall.
```

**Check any page** (yours, your agent's, or a competitor's):

```bash
npm i playwright && npx playwright install chromium
node tools/slop-check.mjs path/to/index.html https://example.com
```

**Compare against the best** (your page next to real references, hero and full page):

```bash
node tools/side-by-side.mjs path/to/index.html https://linear.app https://www.leica-camera.com https://www.teenage.engineering
```

---

## What's inside

**`ANTI-SLOP.md`** (the core, ~450 lines; the agent reads all of it):

| Section | What it does |
|---|---|
| **The one law** | *Slop is a default. Specificity is the opposite of slop. Beauty is what makes specificity land.* |
| **Benchmarks** | The numbers from 519 sites that matter most. |
| **The process** | Eight mandatory steps from brief to critique. |
| **10 signature moves** | Product as hero, type as image, the photograph, the object system, the live demo, the document, the index, real data, the manifesto, the color field. |
| **Through-line and identity** | The idea must shape at least three sections, not just the hero. A drawn wordmark, one owned graphic device, and one image rule. |
| **Make it desirable** | The moment of desire, sense vs. information by category, the screenshot test. |
| **Type, color, layout, shape, imagery, motion, copy** | Concrete rules with numbers, a craft bar for 3D and generated images, a banned-phrase list, and "never fabricate proof." |
| **The Slop Index** | 59 tells, including second-order ones. The hero must score 0. |
| **Critique protocol** | 13 tests: swap, screenshot, thumbnail, squint, default, native material, skeleton, read aloud, real content, 390 px, accessibility, side by side with real references, accessory. |
| **Output contract** | The Design Plan and Critique blocks the agent must produce. |

**`ANTI-SLOP-REFERENCE.md`** (looked up as needed): full benchmark tables, each signature move in depth, **24 industry playbooks**, free typefaces with character (and the overused ones), **180+ reference sites** by category, starter CSS tokens, and the methodology.

**`tools/slop-check.mjs`**: loads a page in a headless browser and counts the mechanically detectable tells.

**`tools/side-by-side.mjs`**: screenshots your page next to reference sites, hero and full page, so the agent (or you) can see where it's weaker.

---

## The examples

Each folder has the page (`index.html`), the agent's Design Plan and self-critique (`DESIGN-PLAN.md`), its generated images, and desktop/mobile screenshots. Open the HTML files locally; they're interactive.

| Prompt | What the agent made |
|---|---|
| "landing page for a dental clinic" | **Adeyemi & Hart.** Both chairs face the garden, so instead of a ceiling you look at a pear tree. The first hour is mostly talking, every price is listed, and if you raise your left hand, they stop. |
| "brick landing page, color red, 3d" | **Hulme & Pyatt.** The whole page is kiln red. The hero is a real three.js sample panel, and the order is a sentence: "Lay me a panel in *Flemish* bond, *kiln-run* reds, with *lime* mortar." Change a word and the panel re-lays itself. |
| "design a landing page for a luxury lighter brand" | **Kiribi.** A lighter hammered from one sheet of brass in Tsubame. Every photo is lit only by its own flame; the wordmark's i-dots are three hammer marks, and you can type your initials to see them cut into the base. |
| "build a landing page for a gradient pack" | **Midpoint.** "No grey in the middle." 48 gradients mixed in OKLCH. The hero is a live specimen: drag the midpoints, or flip to sRGB and watch the same two colours go grey. |

All brands, people, prices, and facts in the examples are invented for the demo and labeled as such, and every photograph is generated and labeled illustrative. The file forbids fabricated proof, so there are no fake reviews, logos, or stats.

---

## The receipts

Everything is in [`research/`](research/): the per-site measurements, the section data, contact sheets of all 519 heroes and of each section type, full-page views of exemplars, and the scripts to re-run the whole study (about 15 minutes on a laptop).

## License

MIT. Use it, fork it, put it in your product. If it helps, link back.
