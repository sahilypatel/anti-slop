# DESIGN PLAN: Ditto

```
DESIGN PLAN
Subject:            Ditto (assumed), from Ditto Systems, Inc., Chicago (assumed). It listens to recorded
                    sales calls (Zoom, Meet, Teams, Aircall, Gong), drafts the Salesforce or HubSpot
                    opportunity update, and attaches every changed field to the second of audio it came
                    from. The rep approves on their phone. For a ten-year-old: "it writes down what the
                    customer said, in the right boxes, and shows where it heard it."
                    Pricing $64 per rep per month, managers free (assumed).
Audience & job:     Buyer: VP Sales / RevOps lead at a 20–200 rep B2B sales team, landing from a peer's
                    Slack link on a Friday after another forecast call built on rep guesses. Secondary:
                    the AE who hates typing notes in the car. Single verb: TRY (run it on your last
                    ten recorded calls; no card).
Proof available:    None. Invented company, no customers. So: no logo wall, no testimonials, no stats
                    band, no ratings. The product demo is the only proof, and a footer line labels all
                    people, accounts, calls, and prices as illustrative concept data.
Voice:              plain, exact, dry. Anti-adjective: hype-y.
Desire:             Relief, then trust. In 3 seconds: "oh, it shows WHERE it heard it." The moment of
                    desire is the hero product: a real call transcript on the left, the opportunity on
                    the right, a yellow marker stroke sweeping across a buyer's sentence and the field
                    on the right changing from "—" to "$180,000" with a thread drawn between them.
Native material:    call transcript (speaker, timestamp, verbatim line) · the opportunity record and its
                    field history ("changed Stage from Discovery to Evaluation") · MEDDPICC fields
                    (metrics, economic buyer, decision criteria, decision process, paper process, pain,
                    champion, competition) · "next step" · the Friday forecast call / Monday pipeline
                    review · the rep's notepad and highlighter · the parking lot after the meeting,
                    where reps actually update the CRM · the waveform and playhead · ditto marks (″),
                    the typist's sign for "same as above" · redlines (old value struck through).
Signature move:     Product as hero, built on one rule: every value Ditto writes carries a receipt
                    (a ditto mark + the timestamp where the buyer said it), and you can follow it back.
Through-line:       Hero: transcript and record side by side; highlights thread to the fields they filled.
                    What it writes: an index of fields, each shown as the buyer's sentence → the value,
                    with its receipt.
                    Approval: the rep's phone draft, each change with its quote and a "hear 6 s" receipt.
                    Blank rule: a record whose unsaid fields are empty and carry questions, no receipt.
                    Forecast: the manager's field-history table, where Ditto rows have receipts and
                    hand-typed rows visibly don't.
Identity:           Wordmark: lowercase "ditto" drawn as single-stroke SVG; the two t's share one
                    crossbar and the dot of the i is a ditto mark (″). Favicon: the ″ on a highlighter
                    square. Owned device: the RECEIPT — ″ + timestamp, set small, always meaning "this
                    value was said out loud at this second" (hero fields, field index, phone, forecast
                    table, footer at scale). Color rule: highlighter yellow only ever sits under words a
                    buyer actually said. Image rule: "from the driver's seat, after the meeting, in
                    whatever light is left; nobody's face."
Hero composition:   Stacked (Linear, Ramp): one-line headline + support/CTA row, then the full-width
                    product at legible size. The product is the point, so it gets the width.
References:         Granola (warm restraint, real notes as the hero), Linear (stacked hero, product at
                    real fidelity, sharp UI detail), Attio (CRM record rendered as a beautiful object).
Type:               Schibsted Grotesk (a news-publisher grotesk: fits "the record") for display + UI,
                    display 500, 76 px desktop / 44 px mobile, tracking −0.03 em, line-height 1.0.
                    Newsreader (text serif) ONLY for words people said aloud: transcript lines and
                    quotes. Rule: spoken = serif, recorded = sans. Body 17 px/1.5 Schibsted.
                    Timestamps in tabular figures of Schibsted (no mono costume).
Color:              --bond   oklch(0.992 0.003 100) #FDFDFB  copy-paper white: the ground
                    --carbon oklch(0.21 0.012 265) #1A1C22  carbon/ballpoint ink: text, buttons
                    --pencil oklch(0.47 0.012 265) #5D616B  muted text (6.0:1 on bond)
                    --rule   oklch(0.91 0.005 265) #E3E4E8  hairlines
                    --card   oklch(0.975 0.003 265)#F6F6F8  CRM pane surface
                    --marker oklch(0.92 0.17 103)  #F2E23C  Stabilo highlighter: ONLY under spoken words
                    White ground because the product is a white CRM and the highlighter needs paper.
Layout:             12 col, 24 px gutters, 64 px margins, max 1320. Left aligned. Dense where the
                    buyer scans (field index, history), airy around the photo and the price.
                    Hero:
                    [ditto]           How it works  Fields  Security  Pricing     Sign in  [Try it]
                    Every field cites the call.            support line (2 sentences)
                                                           [Try it on your last 10 calls]
                    +----------------------------------------------------------------------+
                    | Calls / Halvorsen Freight / Discovery #2                  Dec 3 38:12 |
                    | ▶ 13:15 ▁▃▅▂▆▃▁▂▅▇▃ waveform w/ yellow ticks | Opportunity            |
                    | 11:56 Dale  "...eating forty minutes a stop" | Stage  Discovery→Eval ″|
                    | 13:15 Dale  "...about 180 set aside..."  ~~~~~~> Amount  — → $180,000 ″|
                    |  ...                                         | Champion  Not said yet |
                    +----------------------------------------------------------------------+
Sections:           1 Hero: headline / product window
                    2 Fields: quote → value index
                    3 Approval: photograph + phone
                    4 Blank rule: statement, blank record
                    5 Forecast: history table window
                    6 Price: big number, terms
                    7 Footer: wordmark at scale
Shape & depth:      Precise: 4 px UI radius, 2 px tags, 0 px photo. Hairlines for structure. Exactly
                    two shadows: the two product windows, tight and tinted.
Imagery:            Level 1: real product UI in HTML/CSS. One generated photograph (level 2 mood,
                    labeled as generated): driver's-seat view through a windshield of a half-empty
                    office-park lot at dusk in December, wet asphalt, sodium lights coming on, top of
                    the steering wheel soft in foreground, nobody visible, 35 mm, grain, cool grey grade
                    with warm sodium highlights, right third quiet for the phone UI, no text, 3:2.
Motion:             One orchestrated moment: the hero call plays (≈9 s). The playhead runs, the active
                    line inks in, a marker stroke sweeps under the buyer's words (left to right, like a
                    real highlighter), the field strikes its old value and takes the new one with its
                    receipt, and a thread is drawn between them. After that it's a real control: click
                    any field or receipt to jump to its sentence. Feedback 160 ms. Reduced motion: final
                    state, no sweep.
Copy:               H1: "Every field cites the call."
                    Support: "Ditto listens to your sales calls, drafts the Salesforce update, and links
                    each change to the second the buyer said it. Reps approve; nobody types."
                    CTA: "Try it on your last 10 calls"
Defaults rejected:  1. Purple gradient + glowing dashboard mock → white paper, ink, one highlighter
                       yellow that only marks spoken words; the mock is a real call and a real record.
                    2. "Supercharge your pipeline with AI" + sparkle icon → a claim about provenance
                       ("Every field cites the call"); the word "AI" appears at most once.
                    3. Three feature cards with icons → an index of real sentences and the fields
                       they became.
                    4. Logo marquee + testimonial carousel + three pricing tiers → no proof sections
                       (none exists); one price stated as a sentence.
                    5. Inter/Geist everywhere → Schibsted Grotesk for the record, Newsreader for speech.
                    6. Sparkle/brain logo → drawn "ditto" with the ditto-mark i.
```

Concept data (all assumed, labeled on the page): Ditto, Tessera Labs (the seller using Ditto), Halvorsen
Freight, Pacific Cold Chain, Brandt & Sons Moving, Lone Pine Aggregates, Ocampo Produce, Fleetmark, every
person, transcript line, timestamp, date, and the $64 price.

---

```
CRITIQUE
Slop Index:          Hero 0. Page 1.
                     +1 "testimonial wall" look: the six-row field index is a list of quoted sentences
                        (slop-check flagged it as 6 blockquotes in round 1). Kept: they are call excerpts
                        showing what Ditto extracts, the product's raw material, not endorsements. They're
                        now marked up as excerpts, each paired with its field and receipt, and the page
                        labels every person and company as illustrative.
                     Checked and clear: no purple/gradient/glow, no sparkle, no logo wall, no stats band,
                     no testimonial carousel, no 3-tier pricing, no icon cards, no eyebrows, no mono
                     costume, no accent word in a headline, no banned phrases, one primary action per
                     viewport, one light→dark change (the photograph), 4 px radius family, 2 shadows.
Screenshot moment:   The hero call review: Dale's sentence "we've got about 180 set aside" under a
                     highlighter stroke, a thread running under it to Amount: $180,000 with its ″ 13:15
                     receipt lit yellow. Second: the phone draft floating over the dusk parking lot.
Tests failed/fixed:  Swap test: passes. A Gong/Momentum logo on it breaks the headline, the receipt
                       device, the blank-field rule and the forecast playback, which all come from the
                       "every value has a source" idea.
                     Thumbnail/squint: one focal point per viewport (headline, then the product window,
                       photo, statement, table window, price).
                     Skeleton (failed r1): "What it writes" and "Forecast" shared one heading skeleton
                       (h2 left, lede right). Forecast is now stacked: a one-line h2, then a narrow lede,
                       then the window.
                     Real-content: the longest value ("Demo for Maureen Ochoa, Tue Dec 8. Send security
                       questionnaire first.") wraps cleanly at 390; no-JS shows the finished draft.
                     390/360/320 (failed r2): the phone overflowed by 12 px at 320. Now min(312px,100%).
                       Receipt buttons got a 44 px invisible hit area; footer links got padding.
                     Accessibility: one h1, ordered headings, buttons for actions, AA contrast (unheard
                       transcript lines moved from graphite to pencil, 6:1), focus ring, reduced motion
                       = finished state with no sweep, transcript scroller is focusable.
                     Thread (failed r1): the connector cut through transcript text. It now runs under
                       the spoken words like an underline, then bends into the field at the divider.
                       Round 3: it was drawn one line off while the transcript auto-scrolled. It now
                       hides during scroll and redraws once the transcript settles.
                     slop-check: 1 tell in round 1 (testimonial wall, see above), 0 after.
Reference gaps:      1. First 3 seconds (vs Granola, Attio): they show a finished, legible product at
                        once. At 2.5 s mine was a grey transcript beside an empty record. Fix: playback
                        starts 120 ms after the window is in view, from 11:46 instead of 11:40, ~7 s total
                        instead of 10, unheard lines in readable pencil, and highlights on a shared line
                        sweep in order.
                     2. Typographic detail (vs Linear, Attio): Schibsted's tabular figures spread commas
                        and colons ("$180 ,000", "14 : 47"), and my ditto mark read as "//". Fix:
                        proportional lining figures everywhere except the clock. The ditto mark is
                        redrawn as tapered wedges in the wordmark, receipts and favicon, so it reads as ″.
                     3. Below-the-fold structure (vs Granola, which recomposes every section): two
                        sections shared a skeleton, and the blank-rule card was a small, lost object.
                        Fix: forecast heading recomposed; blank card widened to 6 columns at 15 px with
                        taller rows; the rules became a single stacked column.
Removed accessory:   The PR/DK avatar circles in the call bar (clipped, decorative, said nothing the
                     speaker labels don't). Page didn't get worse.
Human must supply:   A real company, product name and price; real call audio and transcripts (with
                     consent) to replace the Halvorsen/Pacific/Brandt/Lone Pine/Ocampo examples; a real
                     photograph from the driver's seat to replace the generated one; real security,
                     retention and integration facts; customer proof if and when it exists.
```

---

## Director pass (7 → 9)

- **Clarity first (§0, §11.0).** H1 now names the category: "CRM updates that cite the call." (96 px, 0.95 leading,
  −0.035 em). A 21 px support line opens with the job: "Ditto turns your sales calls into Salesforce and HubSpot
  updates, each linked to the second the buyer said it." Nav lockup carries a descriptor ("CRM updates from your
  sales calls"). Stranger test (self-run, cold read of the 1440 screenshot; no fresh agent available as a subagent):
  "a tool that writes CRM updates from sales calls, for sales teams; I'd click Try it on your last 10 calls." 5/5.
- **First frame is the finished draft, not a playing call.** Autoplay is gone. The transcript opens on a whole
  buyer line. The record is ordered as the call was said, and five filled fields (Pain, Competition, Economic buyer,
  Decision process, Amount) are threaded to their yellow quotes above the fold. On load the highlights sweep and the
  threads draw in (~1.2 s). Replay is a button. On mobile, each field lands under the sentence that filled it.
- **Stacked hero.** Headline, then the support line and button tucked beside its second line. The product window
  is the dominant element. No grey fact line under the hero.
- **Photo cut.** The parking-lot photo with a composited phone is replaced by a large phone UI on a flat dusk
  field ("Approve it before you start the car"). This is the page's one light-to-dark change.
- **Headers broken.** "What it listens for" opens on a full-width 52 px call excerpt with its receipt. The blank rule
  is a 76 px statement. The forecast is a stacked question ("Where did that number come from?"). The page ends on
  $64 at 240 px, then a plain one-row footer. The giant footer wordmark is removed. Section headlines vary (a
  question, statements without full stops). The hairline field index became excerpts. The rules list became a
  2×2 grid with no hairlines, so the only table left is the real Salesforce field-history one.
- **Identity varied (§3.2).** The glyph-tweak wordmark (ditto-mark i, shared t-bar) is replaced by a lockup: the
  receipt tag (″ in a box), then a plain single-stroke "ditto". The identity lives in the receipt device: nav,
  favicon, hero receipts, excerpts, phone, forecast table.
- **Protected.** Yellow is still only under spoken words. The ″ + timestamp receipt is unchanged.
- **slop-check:** 1 flag, "decorative gradients: 4 elements". False positive: these are the highlighter strokes,
  one flat yellow drawn as a single-color `linear-gradient` so they can sweep. There's no blend. Everything else
  is clean.
- **Still weak:** the page is about 1,000 words (above the 640 median). The 13:15 line's three threads share one
  underline run, which gets busy. The phone section's left column is sparse at 1440.

---

## Declutter pass (desktop hero panel)

- **One moment, not the whole system.** At rest, only three quotes are threaded to three fields: Fleetmark →
  Competition, "Maureen Ochoa, our CFO" → Economic buyer, "about 180 set aside" → Amount. Each comes from its own
  sentence on its own line, and the record order matches the call order, so the threads never cross or bundle.
  Amount is the single focal point: full-yellow quote, dark 1.5 px thread, lit receipt, active row. The other two
  are secondary: pale yellow, grey hairline thread, muted receipt.
- **Everything else is quiet.** The other quotes have no highlight, and the other fields are filled but their
  receipts stay hidden until hover. The waveform ticks and time scale are gone. The chrome is reduced to
  "Halvorsen Freight / Discovery call 2" and the duration. The record header is just "Salesforce opportunity" and
  the deal name.
- **Air.** Transcript type is 19 px, with 12 px line padding and 14 px field rows. The panel has a fixed 620 px body,
  and the field list fades out at the bottom (a CSS mask, not a background), so about 6–7 fields read above the fold.
- **Still discoverable.** Hovering any field draws its thread and lights its quote. Clicking scrolls the transcript to
  the sentence and brings a lower field into the clear zone. Leaving the list returns to the Amount moment. Replay
  still plays the full call, lighting each field as it's said.
- **Unchanged:** mobile (each sentence followed by its field), headline, support line, CTA, and the highlight +
  receipt system.
- **slop-check:** 0 tells. Earlier, the large highlighter strokes registered as gradients; with fewer lit marks, the
  flag no longer triggers.
