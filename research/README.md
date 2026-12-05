# Research receipts

Everything [ANTI-SLOP.md](../ANTI-SLOP.md) claims with a number comes from this folder.

## What's here

| Path | What it is |
|---|---|
| `desktop-metrics.jsonl` | One JSON record per site (519 sites, 1440 × 900): fonts, size distribution, weights, hero headline settings, body measure, background and text colors, gradient/shadow/blur/border/emoji counts, button radii and labels, page length, word count. |
| `sections.jsonl` | Every page split into its sections (position, height, background, headings, word count, media counts, repeated-card count, price/quote/stat signals). 4,046 usable sections from 432 pages. |
| `mobile-metrics.jsonl` | The same type and color measurements for 45 exemplars at 390 × 844 on a mobile user agent. |
| `desktop-analysis.txt`, `sections-analysis.txt`, `mobile-analysis.txt` | Aggregate outputs, including every hero headline with its typeface, size, weight, tracking, and leading. |
| `sheets/` | Contact sheets of all 519 first viewports, grouped by category. |
| `section-sheets/` | Side-by-side crops of one section type across many sites (heroes, card grids, media, text-led, testimonials, logos, stats, FAQ, pricing, CTAs, footers). |
| `pages/` | Full-page column views of ten exemplars (Linear, Ramp, Oxide, A24, mymind, Function Health, Granola, Waymo, Stripe Press, Teenage Engineering). |
| `scripts/` | Capture, segmentation, analysis, and contact-sheet scripts, plus the site lists. Re-run them to update the numbers. |

## Method

1. **Site selection.** 573 sites in 34 categories. About 480 were picked as best-in-class landing pages by industry, deliberately covering unglamorous categories (civic services, enterprise software, healthcare, retail) as well as celebrated ones. The other 92 came from the current featured listings of Siteinspire, Awwwards (Sites of the Day and of the Month), Minimal Gallery, Hoverstat.es, Httpster, Saaspo, Land-book, Lapa Ninja, Dark Mode Design, and The FWA. Twenty-three galleries were rendered and reviewed in total.
2. **Capture.** `sections.mjs` runs six browser instances in parallel (two pages each), blocks analytics, consent scripts, and video, scrolls each page top to bottom to trigger lazy content, then takes a first-viewport screenshot and a full-page screenshot (up to 16,000 px). The whole set runs in about 15 minutes. Sites that blocked automation or needed a GPU for WebGL were retried in real Google Chrome.
3. **Measurement.** For every visible text node, computed styles are collected and weighted by character count. The "hero" is the largest text in the first ~1.1 viewports. Body measure is estimated from paragraph width ÷ (font size × 0.5). Backgrounds are weighted by element area. Gradients, shadows, backdrop filters, and borders are counted per element. Button radii and labels are read from filled or outlined `a`/`button` elements 28–72 px tall.
4. **Sections.** The DOM is walked to find full-width blocks. Wrappers are split; overlapping layers and carousels are treated as one block; heading-only strips are merged with the block below. `analyze_sections.py` classifies each section from its structure and content and builds the section contact sheets.
5. **Cleaning.** Bot walls, maintenance pages, region selectors, and mis-resolved domains were removed, leaving 519. About 50 sites, mostly luxury fashion and large retail behind Akamai or Cloudflare, could not be captured.
6. **Review.** Heroes, full pages, and section sheets were reviewed by eye. The qualitative patterns in ANTI-SLOP.md (signature moves, industry playbooks, the Slop Index) come from that review, checked against publicly shared outputs from a recent AI "design taste" model, and the "second-order slop" list comes from testing the file on agents.

## Reproduce

```bash
cd research/scripts
npm i playwright && npx playwright install chromium
node sections.mjs sites_v2.json ../out 12                  # capture + segment, ~15 min
REAL_CHROME=1 node sections.mjs retry.json ../out-retry 8  # blocked sites, using installed Chrome
python3 analyze.py ../out/pages.jsonl                      # type, color, surface stats
python3 analyze_sections.py ../out --sheets                # section stats + section contact sheets (needs Pillow)
```

`shot.mjs` takes desktop and mobile screenshots of any local HTML file or URL. Agents can use it for the critique loop in ANTI-SLOP.md §16:

```bash
node shot.mjs path/to/index.html out/prefix
```

`compare.py` rebuilds the before/after images in `examples/before-after/` and `examples/showcase.jpg` from the examples' screenshots (run from the repo root).

## Known limits

- Hero detection takes the largest text in the first viewport. Occasionally that's a promo banner or a wordmark rather than the headline, which is why hero numbers are also reported for headlines ≥ 48 px.
- The section classifier is heuristic. It undercounts logo rows that sit inside the hero, and fast scrolling leaves some reveal-animated sections blank in the crops (the DOM measurements are unaffected).
- Pages change. These numbers are a snapshot from December 2026.
- Measuring the best sites tells you their central tendencies. It doesn't tell you what to do for your subject. That's what the process in ANTI-SLOP.md is for.

## Every site measured (519)

**Developer tools** (39): ghostty.org · planetscale.com · vercel.com · bun.sh · tailwindcss.com · railway.com · posthog.com · clerk.com · warp.dev · sentry.io · convex.dev · fly.io · linear.app · supabase.com · raycast.com · neon.com · zed.dev · resend.com · sanity.io · temporal.io · github.com · astro.build · openrouter.ai · huggingface.co · expo.dev · gitbook.com · graphite.dev · turso.tech · prisma.io · liveblocks.io · inngest.com · unkey.com · replicate.com · together.ai · modal.com · mintlify.com · stripe.com · deno.com · trigger.dev

**AI** (28): anthropic.com · openai.com · perplexity.ai · runwayml.com · krea.ai · mistral.ai · cursor.com · cognition.ai · granola.ai · physicalintelligence.company · lumalabs.ai · suno.com · ideogram.ai · sierra.ai · elevenlabs.io · sesame.com · thinkingmachines.ai · v0.app · decagon.ai · heygen.com · replit.com · hebbia.com · descript.com · pika.art · abridge.com · glean.com · harvey.ai · midjourney.com

**Productivity** (26): arc.net · culturedcode.com/things · framer.com · superhuman.com · craft.do · figma.com · mymind.com · airtable.com · are.na · loom.com · obsidian.md · coda.io · miro.com · notion.com · pitch.com · spline.design · tana.inc · readymag.com · amie.so · webflow.com · dropbox.com · screen.studio · diabrowser.com · slack.com · reflect.app · rive.app

**Consumer apps** (11): partiful.com · strava.com · bereal.com · lux.camera · opal.so · hinge.co · copilot.money · flighty.com · structured.app · dayoneapp.com · calory.app

**Fintech** (20): mercury.com · robinhood.com · wise.com · apple.com/apple-card · monzo.com · n26.com · brex.com · revolut.com · puzzle.io · betterment.com · klarna.com · ramp.com · press.stripe.com · arc.tech · carta.com · pilot.com · ramp.com/treasury · monarchmoney.com · column.com · public.com

**Consumer hardware** (16): teenage.engineering · apple.com · sonos.com · remarkable.com · ouraring.com · dji.com · leica-camera.com · nothing.tech · bang-olufsen.com · rabbit.tech · dyson.com · daylightcomputer.com · analogue.co · fairphone.com · thelightphone.com · onepeloton.com

**Robotics** (7): 1x.tech · figure.ai · skydio.com · agilityrobotics.com · bostondynamics.com · maticrobots.com · flyzipline.com

**Automotive and mobility** (12): polestar.com · porsche.com · lucidmotors.com · cowboy.com · waymo.com · brompton.com · rivian.com · scoutmotors.com · slate.auto · zoox.com · specialized.com · vanmoof.com

**Aerospace, defense, industrial** (11): anduril.com · hadrian.co · spacex.com · saronic.com · varda.com · astranis.com · boomsupersonic.com · relativityspace.com · apexspace.com · castelion.com · firefly.com

**Fashion** (19): loewe.com · acnestudios.com · ourlegacy.com · kith.com · toteme-studio.com · arcteryx.com · stussy.com · aimeleondore.com · mfpen.com · thereformation.com · lemaire.fr · ganni.com · studionicholson.com · norseprojects.com · everlane.com · satisfyrunning.com · bottegaveneta.com · nike.com · on.com

**Beauty** (12): lelabofragrances.com · byredo.com · glossier.com · augustinusbader.com · drunkelephant.com · kosas.com · summerfridays.com · diptyqueparis.com · tatcha.com · haus-labs.com · fentybeauty.com · rhodeskin.com

**Food and beverage** (21): oatly.com · graza.co · eatfishwife.com · drinkolipop.com · diasporaco.com · athleticbrewing.com · bluebottlecoffee.com · omsom.com · liquiddeath.com · tonyschocolonely.com · takearecess.com · momofuku.com · flybyjing.com · brightland.co · magicspoon.com · middaysquares.com · seed.com · drinkpoppi.com · ritual.com · haus.com · sietefoods.com

**Hospitality and travel** (12): aman.com · airbnb.com · belmond.com · rosewoodhotels.com · sohohouse.com · hopper.com · dishoom.com · elevenmadisonpark.com · sweetgreen.com · designhotels.com · sixsenses.com · thehoxton.com

**Home and furniture** (11): hay.com · floydhome.com · muuto.com · article.com · usm.com · burrow.com · vipp.com · fermliving.com · ruggable.com · schoolhouse.com · parachutehome.com

**Architecture and real estate** (9): big.dk · oma.com · heatherwick.com · compass.com · zaha-hadid.com · studiogang.com · herzogdemeuron.com · olafureliasson.net · mvrdv.com

**Editorial and media** (16): theverge.com · kinfolk.com · newyorker.com · eyeondesign.aiga.org · semafor.com · restofworld.org · vox.com · dezeen.com · anothermag.com · apartamentomagazine.com · monocle.com · aeon.co · wired.com · ft.com · pudding.cool · itsnicethat.com

**Studios and agencies** (16): work.co · pentagram.com · basicagency.com · wearecollins.com · manualcreative.com · area17.com · metalab.com · koto.studio · ueno.co · order.design · buck.co · thebrowsercompany.com · sagmeister.com · dept.com · instrument.com · ilovedust.com

**Health and wellness** (14): functionhealth.com · headspace.com · onemedical.com · parsleyhealth.com · eightsleep.com · levels.com · asktia.com · mavenclinic.com · prenuvo.com · ezra.com · withforward.com · superpower.com · noom.com · hellohinge.com

**Climate and energy** (12): climeworks.com · terraformindustries.com · heirloomcarbon.com · cfs.energy · patch.io · charmindustrial.com · rondo.com · fervoenergy.com · sublime-systems.com · helionenergy.com · antora.energy · watershed.com

**Education** (15): duolingo.com · ciechanow.ski · domestika.org · synthesis.com · recurse.com · speak.com · mathacademy.us · sololearn.com · outschool.com · reforge.com · brilliant.org · ycombinator.com/library · maven.com · alpha.school · khanacademy.org

**Culture, entertainment, games** (19): nintendo.com · tate.org.uk · ableton.com · spotify.com · mubi.com · thatgamecompany.com · devolverdigital.com · annapurnainteractive.com · nts.live · riotgames.com · panic.com · serpentinegalleries.org · bandcamp.com · supergiantgames.com · barbican.org.uk · neonrated.com · lacma.org · moma.org · a24films.com

**Music and audio** (7): splice.com · native-instruments.com · roli.com · arturia.com · ableton.com/en/push · soundtoys.com · elektron.se

**Biotech and science** (13): neuralink.com · retro.bio · isomorphiclabs.com · arcinstitute.org · ginkgobioworks.com · recursion.com · newlimit.com · periodiclabs.ai · generatebiomedicines.com · altoslabs.com · chaidiscovery.com · science.xyz · colossal.com

**Crypto** (11): phantom.com · rainbow.me · ethereum.org · uniswap.org · coinbase.com · base.org · zora.co · safe.global · farcaster.xyz · family.co · solana.com

**Enterprise B2B** (20): deel.com · datadoghq.com · palantir.com · attio.com · retool.com · gong.io · ironcladapp.com · zendesk.com · drata.com · vanta.com · snowflake.com · mercor.com · rippling.com · clay.com · scale.com · intercom.com · gusto.com · salesforce.com · plaid.com · workday.com

**Retail and DTC** (7): carawayhome.com · ikea.com · ridgewallet.com · great-jones.com · brooklinen.com · muji.us · allbirds.com

**Public sector and nonprofit** (12): gov.uk · wikipedia.org · mozilla.org · charitywater.org · eff.org · givedirectly.org · codeforamerica.org · signal.org · wikimediafoundation.org · usds.gov · nhs.uk · ourworldindata.org

**Type foundries** (5): klim.co.nz · colophon-foundry.org · pangrampangram.com · grillitype.com · rsms.me/inter

**Personal sites** (6): rauno.me · paco.me · joshwcomeau.com · emilkowal.ski · maggieappleton.com · jhey.dev

**Siteinspire picks** (18): charles.fr · maximalestudio.com · tacaloa.com · conwest.com · berryreader.com · moxietheatre.com · madethought.com · madebyhusk.com · typedarkroom.com · wedge.work · maisonintegre.com · albersfoundation.org · under10archive.com · etoile.com · typical.net · ledboise.com · blond.cc · stripe.press

**Awwwards picks** (19): getty.edu · deltacafes.com · siena.film · davidwhyte.com · agrumeafarm.it · pda.archi · floema.com · sondaven.com · lamalama.com · era-residence.com · terminal-industries.com · zentry.com · mont-fort.com · animejs.com · huxleysaga.com · oryzo.ai · sloshseltzer.com · landonorris.com · santionispirits.com

**Minimal Gallery, Hoverstat.es, Httpster picks** (16): oblikworks.com · shapesbyhydro.com · ossa.wine · snohetta.com · counter-forms.com · cosmos.so · softlabor.biz · bauhausclock.com · official.business · ballet-de-marseille.com · makingsoftware.com · theindex.website · andrewtrousdale.com · wiz.io · muda.co · xk.studio

**Saaspo, Land-book, Lapa picks** (30): privy.io · baseten.co · griffin.com · customer.io · polar.sh · oxide.computer · cal.com · beehiiv.com · sketch.com · paper.design · laravel.com · dub.sh · cloudflare.com · fal.ai · frame.io · optimism.io · thatch.com · span.app · steel.dev · prado.com · serverobotics.com · how.studio · relume.io · trypico.online · clusia.com · sandbar.com · brand.ai · zero.inc · lovable.dev · fibery.io

**Dark Mode Design and FWA picks** (9): plastic.audio · stash.cool · hellohello.is · eclipse.space · screen.movie · orchestrated.nl · terrafirma.inc · unseen.co · tinycomputer.co
