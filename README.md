# Tanah Batak V1.9 — Foundations of Sumatra
Static HTML/CSS/JS. Deploy all files to GitHub and Vercel (Other, no build).
45 simulated regions covering mainland Sumatra. Coastline derived from Natural Earth low resolution public-domain dataset; internal boundaries are clipped Voronoi cells, not historical borders. Offshore islands and detailed lake shoreline are omitted. Start in Pangururan with one huta, 350 people, 100 G, 25 ADM, 10 TECH. New save slot.
Adds literacy (research contribution), subsistence and unemployment estimates, turmoil indicator, administrative upkeep, construction concurrency and cancellation. Market access is a potential indicator, not a separate regional market. Existing 52 technologies and company system retained. Historical population and borders are fictional balancing values.

## V1.9.1
Campaign 1600–2000 (4800 monthly turns). Adds seven national ideas, three provincial development attributes, five buildings, seven recruitable unit types and military/maritime research branches. Modern-era research is a simplified progression, not a historical database. Naval units are tracked and maintained but do not yet participate in naval combat. Save slot batakV191. Upload all files to GitHub/Vercel. JavaScript syntax checked; browser gameplay not verified.

## V1.9.2
Adds national missions, modifier panel, province resource multipliers, estimated social groups, local investment funds, fiscal controls and diplomatic research acceleration. Resource potentials are fictional balancing values. Social groups are estimates, not independent POP agents. Military budget affects costs only; research acceleration uses diplomatic contacts, not NPC technology inventories. New save slot batakV192.

## V1.9.4
Map-first UI, cursor-anchored scroll zoom (1–12x), drag pan, home focus, population lens, animated pixel inhabitants. New save slot. Pixel art is decorative, not transport simulation.

V1.9.6: regional NPC treasury, construction, research, army and shared diplomacy; decorative terrain. NPCs do not yet wage autonomous wars. Fictionalized borders.

## V1.9.7 Living Society
Persistent seven household cohorts, gradual occupational mobility, income and savings, household basket affordability, domestic migration of unemployed people, and estimated demographic flows. NPC cohorts are initial estimates only. Household purchases are a separate affordability model, not yet fed back into market clearing. Birth/death counts are inferred from net population change. New save slot.

V2.0: industry-specific methods, household demand, indicative local prices, boot diagnostics and layout fixes. Browser navigation blocked by environment policy; VM smoke test only.

V2.0.1: Balige capital, five Batak regions, 40 total regions, camera starts focused on capital, readable zoom labels, updated missions, new save slot. Province boundaries are simplified game geometry. Browser interaction and full campaign balance not verified.

## V2.0.2 — Core Mechanics & Tooltips
- Contextual hover/focus help for construction, research, development, diplomacy, recruitment, map and national statistics; disabled construction explains prerequisites.
- Construction validation shared by UI and action, one trade direction per commodity, safe research and cancellation indices, automatic pause for events/end date.
- Retains V2.0.1 save slot and Balige map. Resume time manually after choosing an event.
- Tested JavaScript syntax and 120 monthly ticks plus all menu render functions using a mock DOM. Actual browser pointer interactions not tested.

V2.0.3: royal CSS, nested tooltips (650ms, Esc), actual monthly history charts (120 samples), occupation donut, six SVG commodity icons, two stylized SVG event scenes. Same save slot. Browser interactions not tested.

V2.0.4: statecraft.js adds technology-gated laws, institutions, regional trade partners and six-month diplomatic crises. New save slot. Regional trade uses existing market clearing; NPC inventories, shared bloc market, and full warfare are not implemented. Browser runtime not verified.

## V2.0.5 — Event Framework & 1900 Campaign
- Campaign stops January 1900 (3600 monthly turns); new save slot.
- `js/events-data.js` holds 10 weighted event definitions with year, eligibility, cooldown and decisions; `js/events.js` handles selection, effects, pause, modal and saved history.
- Reuses two existing SVG illustrations. Effects currently limited to treasury, legitimacy and research points. No unique portraits or NPC events yet.
- Council democracy unlock moved to 1880; post-1900 technology IDs retained internally for compatibility but their era tabs are hidden.

V2.0.6: profile flag (fictional), full-screen technology grid, direct attack using existing conflict resolution, delayed tooltips and reduced-motion support. Existing save slot retained. Browser testing pending.
