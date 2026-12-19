// Derived from the HUMAN-approved Stromek V5. All state, DOM and CSS are scoped to this exhibit.
import {clamp,nodes,evaluateGeometry} from "./model.mjs";
import {vibeMessages} from "./stromek-vibe.mjs";
const english = {
  "Vizitka": "Business card",
  "Jaroslav · Adventní vibe coding": "Jaroslav · Advent vibe coding",
  "Jak matematik kupuje stromek": "How a mathematician buys a Christmas tree",
  "Finále": "Finale",
  "‹ Zpět": "‹ Back",
  "Dále ›": "Next ›",
  "Scény": "Scenes",
  "Původní náčrt": "Original sketch",
  "„Takhle to dnes ráno vzniklo…": "“This is how it all began this morning…",
  "…a potom – prostě jsem se u snídaně cítil ve vibe-formě.“": "…and then — I was simply in the vibe at breakfast.”",
  "1. prosince 2026. Jak velký stromek se vejde pod strop, aniž by jeho nejnižší rozvětvení kolidovalo s úchytem na horní hraně květináče?": "1 December 2026. How tall a tree will fit beneath the ceiling without its lowest branches interfering with the fitting on the planter's upper rim?",
  "Strop": "Ceiling",
  "Stolek": "Table",
  "Květináč": "Planter",
  "Zanoření": "Insertion depth",
  "Rezerva na špičku": "Topper clearance",
  "Minimální zanoření doplněno na podnět AI.": "Minimum insertion depth added at AI's suggestion.",
  "Graf a orientační tabulka": "Graph and reference table",
  "Délka bez špičky · L": "Length without topper · L",
  "Volný kmen · F": "Bare trunk · F",
  "Minimum F": "Minimum F",
  "strop": "ceiling",
  "podlaha": "floor",
  "✓ Vyhovuje": "✓ Fits",
  "✕ Nevyhovuje": "✕ Does not fit",
  "Zadejte dva rozměry.": "Enter both dimensions.",
  "Příliš vysoký stromek.": "Tree is too tall.",
  "Zkontrolujte rozměry.": "Check the dimensions.",
  "Příliš krátký kmen.": "Bare trunk is too short.",
  "Vyhovuje": "Fits",
  "Výpočet…": "Calculating…",
  "Mimo výřez grafu.": "Outside the plotted range.",
  "Zkuste interpolovat!": "Try interpolating!",
  "↻ Znovu": "↻ Replay",
  "Orientační hodnoty": "Reference values",
  "Všechny údaje v cm.": "All values in cm.",
  "Od náčrtu k instalaci": "From sketch to installation",
  "Dnes metr. Zítra?": "A tape measure today. Tomorrow?",
  "Metr a kalkulačka": "Tape measure and calculator",
  "Změřit L a F, vyhodnotit rozměry.": "Measure L and F, check the dimensions.",
  "Fotografie místo metru": "A photo instead of a tape measure",
  "Odhad z fotografie s předmětem známé velikosti.": "Estimate dimensions from a photo with a reference object of known size.",
  "Pověřit agenta": "Delegate to an agent",
  "Předat náčrt a termín převzetí. Ostatní zařídit.": "Provide a sketch and a delivery time. Let the agent handle the rest.",
  "Druhá a třetí možnost jsou představou další automatizace.": "The second and third options envision further automation.",
  "Náčrt + termín": "Sketch + delivery time",
  "Vstup od člověka.": "The human input.",
  "Model a výběr": "Model and selection",
  "Rozměry, nabídky, vhodný stromek.": "Dimensions, offers, a suitable tree.",
  "Objednávka a doprava": "Order and delivery",
  "Domluvení termínu za schválených podmínek.": "Arrange delivery under approved conditions.",
  "Zazvonění u dveří": "Ring at the door",
  "Stromek dorazí, následuje instalace.": "The tree arrives and is installed.",
  "Hypotetická agentická služba, nikoli hotový produkt.": "A hypothetical agent-based service, not a finished product.",
  "Hotový stromek": "The finished tree",
  "Od náčrtu ke stromku": "From sketch to tree",
  "Ranní náčrt, dvě nerovnice a funkční pomůcka na tržiště.": "A morning sketch, two inequalities and a working tool for the market.",
  "Technologie přestávají být limitem realizovatelnosti.": "Technology is ceasing to limit what is possible.",
  "Limitem je naše představivost.": "Our imagination is the limit.",
  "A co kdyby příště stačil náčrt a termín, kdy jste doma?": "What if next time all you needed was a sketch and a time when you are home?",
  "Původní web ↗": "Original website ↗",
  "LinkedIn ↗": "LinkedIn ↗",
  "Autentický ruční náčrt stromku u levé zdi, s rozměry a nerovnicemi": "Authentic hand-drawn sketch of the tree beside the wall on the left, with dimensions and inequalities",
  "Stromek u zdi vlevo na stolku v květináči": "Tree beside the left wall, in a planter on a table",
  "Graf přípustné oblasti L a F": "Graph of feasible L and F values",
  "Délka L v centimetrech": "Length L in centimetres",
  "Volný kmen F v centimetrech": "Bare trunk F in centimetres",
  "Délka L": "Length L",
  "Volný kmen F": "Bare trunk F",
  "Diskrétní hodnoty v centimetrech": "Discrete values in centimetres",
  "Pohyblivý bod, ovládejte šipkami": "Movable point; use arrow keys",
  "Skutečný ozdobený vánoční stromek instalovaný na stolku při levé zdi": "Actual decorated Christmas tree installed on the table by the left wall",
  "Příběh scény": "Scene story",
  "Ukázka scény": "Scene illustration",
  "‹ Zpět na vizitku": "‹ Back to card",
  "Zvětšit ↗": "Enlarge ↗",
  "Vibe coding · 4 příspěvky": "Vibe coding · 4 contributions",
  "Celý vibe ↗": "Full vibe ↗",
  "Zavřít": "Close",
  "Původní české příspěvky": "English translation of the original Czech contributions",
  "Vibe coding – 4 příspěvky": "Vibe coding – 4 contributions",
  "Zvětšený náčrt": "Enlarged sketch",
  "Příspěvky z vývojového vlákna": "Contributions from the development thread",
  "Zvětšit původní náčrt": "Enlarge original sketch",
  "Otevřít celé vývojové vlákno": "Open all four contributions"
};
const styles = "\n:host{display:block;width:100%;text-align:left;color-scheme:dark;--bg:#091425;--panel:#101c30;--panel2:#15243d;--ink:#eef3f8;--muted:#a9bdd4;--gold:#edc77a;--line:#3a506b;--green:#80d994;--red:#ff8c84}\n*{box-sizing:border-box}:host{color:var(--ink);font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-weight:400;line-height:normal}\nbutton,input{font:inherit}button,a{touch-action:manipulation}button,a.btn{border:1px solid #536682;background:#172945;color:var(--ink);border-radius:8px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;line-height:1.12;min-height:28px;padding:5px 8px;white-space:nowrap}button:hover,a.btn:hover{background:#243d5a}button:focus-visible,a:focus-visible,input:focus-visible,svg:focus-visible{outline:2px solid var(--gold);outline-offset:2px}button:disabled{opacity:.42;cursor:default}\n.primary,.step.active{background:var(--gold);color:#101c30;border-color:var(--gold);font-weight:700}.primary:hover,.step.active:hover{background:#ffd995}\n.shell{height:100dvh;padding:14px 10px 18px;display:grid;grid-template-rows:repeat(2,minmax(0,min(calc((100dvh - 40px)/2),calc(100vw - 20px))));gap:8px;justify-content:stretch;align-content:center;overflow:hidden}\n.panel{container-type:size;min-width:0;min-height:0;display:flex;flex-direction:column;background:linear-gradient(155deg,var(--panel),var(--panel2));border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 30px #0005;padding:clamp(9px,2.4vw,16px);overflow:hidden}\n.head{display:flex;align-items:center;gap:clamp(10px,4cqw,20px);flex:none;padding-bottom:clamp(6px,2cqh,12px);border-bottom:1px solid #3a506b80;min-width:0}\n.head .btn{font-size:clamp(10px,3.3cqw,14px);color:var(--gold)}\n.headgroup{min-width:0;flex:1}\n.kicker{font-size:clamp(9px,2.6cqw,13px);line-height:1.15;color:var(--gold);letter-spacing:.015em}\n.head h1,.head h2{margin:2px 0 0;font:600 clamp(13px,3.9cqw,21px)/1.16 Georgia,serif;color:var(--ink)}\n.count{font-size:clamp(10px,2.7cqw,13px);white-space:nowrap;color:var(--gold);margin-left:auto}\n.body{min-height:0;flex:1;overflow:auto;display:flex;flex-direction:column;gap:clamp(5px,1.8cqh,12px);padding-top:clamp(6px,2cqh,13px);font-size:clamp(11px,3.45cqw,16px);line-height:1.32;scrollbar-width:thin}\n.body h2,.body h3,.body p,.body figure{margin:0}.body h2{font:600 clamp(16px,5.1cqw,28px)/1.15 Georgia,serif}.body h3{font-size:clamp(11px,3.4cqw,17px)}\n.muted{color:var(--muted)}.gold{color:var(--gold)}.good{color:var(--green)}.bad{color:var(--red)}.small{font-size:clamp(10px,2.9cqw,13px)}\n.nav{flex:none;display:flex;align-items:center;justify-content:space-between;gap:5px;border-top:1px solid #3a506b80;padding-top:clamp(6px,1.5cqh,10px);margin-top:5px}\n.nav button{font-size:clamp(10px,3.1cqw,14px);padding:4px 7px;min-height:26px}.navsteps,.navactions{display:flex;gap:4px;align-items:center}.step{min-width:22px}.nav .step[data-scene=\"3\"]{padding-inline:6px}\n.quote{font:italic 600 clamp(16px,5.5cqw,31px)/1.14 Georgia,serif;color:var(--gold)}\n.quote span{display:block}.quote span+span{padding-left:clamp(13px,5cqw,30px);margin-top:3px}\n.geneze{justify-content:space-between}\n.kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(4px,1.4cqh,10px)}\n.kpi{border:1px solid #ffffff18;background:#ffffff06;padding:clamp(4px,1.3cqh,10px);border-radius:10px;display:flex;flex-direction:column;gap:1px}\n.kpi .label{font-size:clamp(9px,2.7cqw,13px);color:var(--muted)}.kpi strong{font-size:clamp(14px,4.7cqw,24px);line-height:1.1;font-variant-numeric:tabular-nums}\n.photo{min-height:0;flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;border-radius:8px;background:#0a132380}\n.photo img{width:100%;height:100%;object-fit:contain;display:block;min-height:0}.eq{color:var(--gold);font:500 clamp(11px,3.45cqw,18px)/1.15 Georgia,serif;text-align:center;padding:5px 2px}\n.twocol{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:clamp(6px,2cqw,14px);min-height:0;min-width:0}\n.schemehost,.graphhost{display:flex;min-width:0;min-height:0;align-items:center;justify-content:center}\n#scheme,#graph{width:100%;height:100%;display:block;overflow:visible}\n.controlcol{min-width:0;display:flex;flex-direction:column;gap:clamp(5px,1.6cqh,10px);justify-content:center}\n.control{border:1px solid #ffffff1a;background:#ffffff06;border-radius:9px;padding:clamp(5px,1.4cqh,9px);display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:3px 4px;min-width:0}\n.control input[type=range]{grid-column:1/-1}\n.control label{color:var(--muted);font-size:clamp(10px,3cqw,14px);line-height:1.15}.fieldline{display:flex;align-items:center;gap:3px}\ninput[type=range]{width:100%;min-width:0;margin:0;accent-color:var(--gold);height:18px;cursor:pointer}\ninput[type=number]{width:clamp(40px,14cqw,67px);box-sizing:border-box;min-width:0;padding:2px 3px;color:var(--gold);border:1px solid #526784;background:#0c182b;border-radius:5px;font-weight:650;font-size:clamp(12px,4cqw,19px);font-variant-numeric:tabular-nums}\ninput:disabled{opacity:.62}\n.unit{font-size:clamp(9px,2.8cqw,13px);color:var(--muted)}.interval{border-top:1px solid #ffffff20;padding-top:4px;line-height:1.24;font-size:clamp(10px,2.9cqw,14px)}\n.interval strong{color:var(--gold);display:block;font-size:clamp(13px,4cqw,21px)}\n.verdict{font-weight:650;font-size:clamp(11px,3.4cqw,17px)}\n.mathline{font:600 clamp(12px,3.65cqw,19px)/1.18 Georgia,serif;text-align:center;color:var(--gold);flex:none}\n.graphcol{display:flex;flex-direction:column;min-width:0;min-height:0;gap:4px;align-items:stretch}\n.graphhost{flex:1;min-height:0}\n.graphfoot{display:flex;flex-direction:column;gap:3px;text-align:center;font-size:clamp(9px,2.7cqw,13px);line-height:1.2;color:var(--muted)}\n.graphfoot button{font-size:inherit;min-height:22px;padding:4px 4px;align-self:center}\n.tablecol{min-width:0;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:4px}\n.tablecol h3{color:var(--gold);font-size:clamp(10px,3cqw,14px);text-align:left;white-space:nowrap}\ntable{width:100%;table-layout:fixed;border-collapse:collapse;flex:none;height:auto;font-size:clamp(10px,3.05cqw,15px);font-variant-numeric:tabular-nums}table thead tr{height:clamp(16px,4.7cqh,25px)}table tbody tr{height:clamp(18px,5.7cqh,30px)}\nth,td{text-align:center;border-bottom:1px solid #ffffff18;padding:2px 0;white-space:nowrap;line-height:1.12}th{font-size:clamp(9px,2.6cqw,12px);color:var(--muted);font-weight:500;vertical-align:bottom}td{vertical-align:middle}tbody tr.pending{visibility:hidden}tbody tr.new td{animation:rowflash .32s ease-out}@keyframes rowflash{from{background:#edc77a65}to{background:transparent}}\n.pipeline{display:flex;flex-direction:column;gap:clamp(4px,1.5cqh,10px);justify-content:center;flex:1}.pipe{display:flex;gap:8px;align-items:center;padding:clamp(4px,1.5cqh,10px) 7px;border:1px solid #ffffff1b;border-radius:8px;background:#ffffff05}.pipe i{font-style:normal;flex:none;color:var(--gold);font-weight:700}.pipe strong{font-size:clamp(11px,3.4cqw,16px);display:block}.pipe p{font-size:clamp(10px,3.0cqw,14px);color:var(--muted);line-height:1.22}.future{font-size:clamp(9px,2.8cqw,13px);color:var(--muted);line-height:1.24}.finaltext{justify-content:center;gap:clamp(10px,3.4cqh,26px)}.finaltext .point{font:italic 600 clamp(17px,5.8cqw,30px)/1.16 Georgia,serif;color:var(--gold)}.links{display:flex;gap:5px;flex-wrap:wrap}.links .btn{font-size:clamp(10px,3cqw,14px);min-height:25px;padding:5px 7px}\n@media(min-width:721px){.shell{padding:16px 10px;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,min(calc(100dvh - 32px),calc((100vw - 28px)/2)));width:min(100%,calc((100dvh - 32px)*2 + 28px));margin:auto;align-items:stretch;align-content:center}.panel{padding:clamp(12px,1.45vw,20px)}.nav button{padding-inline:clamp(8px,2cqw,14px)}.head{padding-bottom:clamp(8px,2.2cqh,16px)}}\n@media(max-height:700px) and (max-width:720px){.panel{padding:9px 10px;border-radius:14px}.head{padding-bottom:5px}.body{gap:5px;padding-top:5px}.nav{margin-top:4px;padding-top:5px}.quote{font-size:clamp(15px,4.9cqw,20px)}.geneze .intro{font-size:clamp(10.5px,3.3cqw,13px);line-height:1.24}.geneze{gap:4px}.geneze .gold{font-size:11px}.kpi{padding:4px 6px}.kpi .label{font-size:9.5px}.kpi strong{font-size:14px}.controlcol{gap:5px}.control{padding:5px 6px}.nav button{min-height:24px;padding:4px 6px}.mathline{font-size:12px}.pipe{padding:4px 6px}.pipeline{gap:4px}}\n\n/* V3 — compact square composition, preserve the approved A/B story and controls. */\n.modelA{gap:2px;padding-top:clamp(4px,1.3cqh,9px)}\n.modelA .mathline{margin:0 0 1px}\n.modelA .schemehost{align-items:flex-start}\n.modelA .controlcol{gap:clamp(4px,1.2cqh,8px)}\n.modelA .control{padding:clamp(4px,1.1cqh,8px)}\n.modelB{padding-top:clamp(4px,1.3cqh,9px);gap:4px}\n.modelB .tablecol .small{margin-top:3px}\n.horizont{gap:clamp(5px,1.8cqh,12px);scrollbar-width:none}\n.horizont::-webkit-scrollbar{display:none}\n.horizont .pipeline{min-height:0;flex:0 1 auto;gap:clamp(4px,1.2cqh,8px);justify-content:flex-start}\n.horizont .pipe{padding:clamp(4px,1.1cqh,9px) 7px}\n.horizont .pipe p{line-height:1.2}\n.horizont .future{margin-top:2px}\n.finaltext h2{margin-bottom:1px}\n.finaltext .point{font-weight:500;line-height:1.23}\n.finaltext p:not(.point){line-height:1.34}\n.finaltext .links{margin-top:2px}\n@media(max-height:700px) and (max-width:720px){\n  .horizont{gap:5px}\n  .horizont .pipe{padding:3px 6px}\n  .horizont .pipe p{font-size:10px;line-height:1.15}\n  .horizont .future{font-size:9.5px}\n  .finaltext{gap:9px}\n  .finaltext .point{font-size:clamp(16px,5.4cqw,19px)}\n  .modelA .controlcol{gap:4px}\n}\n\n/* V4 — dimensional inputs and the complete motto. */\n.kpi-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.14fr);gap:4px}\n.kpi-split>div{display:flex;flex-direction:column;gap:1px;min-width:0}\n.kpi-split>div+div{padding-left:5px;border-left:1px solid #536682}\n.kpi-split strong{font-size:clamp(12px,4cqw,22px);white-space:nowrap}\n.kpi-split .label{white-space:nowrap}\n.finaltext .point span{display:block}\n.finaltext .point span+span{margin-top:.34em}\n@media(max-height:700px) and (max-width:720px){\n  .geneze .intro{font-size:clamp(10.5px,3.3cqw,13px)}\n  .finaltext{gap:7px}\n  .finaltext .point{font-size:clamp(15px,4.9cqw,19px)}\n}\n/* V5 — measurement colours match their dimension lines. */\n.measure-L{--measure-color:#81c9fa}\n.measure-F{--measure-color:#edc77a}\n.control.measure-L label,.control.measure-L .unit,.control.measure-L input[type=number],\n.control.measure-F label,.control.measure-F .unit,.control.measure-F input[type=number]{color:var(--measure-color)}\n.control.measure-L input[type=range],.control.measure-F input[type=range]{accent-color:var(--measure-color)}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n/* Preserve V5 panel geometry. A scrollable body is the accessibility fallback. */\n.body{overscroll-behavior:contain;scroll-padding:4px}\n.body:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n.geneze,.finaltext,.controlcol,.tablecol,.pipeline{justify-content:safe center}\n.geneze{justify-content:space-between}\n.headgroup{overflow-wrap:break-word}\n:host([lang=en]) .kpi-split .label{white-space:normal}\n:host([lang=en]) .head h1{font-size:clamp(12px,3.65cqw,20px)}\n@media(max-width:720px) and (max-height:700px){\n :host([lang=en]) .head h1{font-size:clamp(12px,3.5cqw,15px)}\n :host([lang=en]) .geneze{gap:3px}\n :host([lang=en]) .geneze .intro{font-size:clamp(10.5px,3.2cqw,12px);line-height:1.16}\n :host([lang=en]) .geneze .quote{font-size:clamp(14px,4.35cqw,19px);line-height:1.1}\n :host([lang=en]) .geneze .quote span+span{margin-top:2px;padding-left:12px}\n :host([lang=en]) .geneze .kpis{gap:3px}\n :host([lang=en]) .geneze .kpi{padding:3px 4px}\n :host([lang=en]) .geneze .kpi .label{font-size:9px;line-height:1.1}\n :host([lang=en]) .geneze .kpi-split .label{white-space:nowrap;letter-spacing:-.025em}\n :host([lang=en]) .geneze .gold{font-size:10px;line-height:1.15}\n :host([lang=en]) .pipe strong{font-size:clamp(10px,3.2cqw,14px)}\n :host([lang=en]) .pipe p{font-size:10px}\n :host([lang=en]) .tablecol h3{white-space:normal}\n :host([lang=en]) .finaltext{gap:6px}\n}\n@media(max-width:720px) and (max-height:560px){\n .shell{height:auto;min-height:100dvh;grid-template-rows:repeat(2,minmax(280px,auto));overflow:visible}\n .panel{height:280px}\n}\n@media(min-width:721px) and (max-height:350px){\n .shell{height:auto;min-height:100dvh;grid-template-rows:minmax(280px,auto);overflow:visible}\n .panel{height:280px}\n}\n@media(hover:none),(pointer:coarse){\n .primary:not(:disabled),.step.active{background:var(--gold);color:#101c30}\n .primary:active:not(:disabled){background:#ffd995}\n}\n\n/* Approved 1AB: unchanged A, four measured rows in B. Header controls match Fingering. */\n.head #home,.head #language{font-family:inherit;font-weight:400;font-size:11px;letter-spacing:0;line-height:1.15;display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid #536e8a;border-radius:8px;color:var(--ink);background:transparent;padding:4px 5px;min-height:28px;white-space:nowrap;flex-shrink:0;text-decoration:none}\n.head #language{min-width:26px;padding:3px 4px}\n@media(hover:hover) and (pointer:fine){.head #home:hover,.head #language:hover{background:#36536e}}\n@container(max-width:440px){.head #home,.head #language{font-size:clamp(7.8px,2.4cqw,10px);letter-spacing:-.025em;padding:4px 3px}.head #language{padding:3px 4px}}\n#panelB .head{gap:clamp(7px,3cqw,18px)}#panelB .head h2{flex:1;min-width:0}#panelB .count{margin-left:0}\n#panelA .head{gap:clamp(7px,3cqw,20px)}\n#panelB.scene-one{display:grid;grid-template-rows:minmax(0,1fr) minmax(0,9fr);padding-block:0}\n#panelB.scene-one .head{min-height:0;padding:0;overflow:hidden}\n#panelB.scene-one .head h2{margin:0}\n#panelB.scene-one #right{display:grid;grid-template-rows:minmax(0,5fr) minmax(0,1fr) minmax(0,3fr);gap:0;overflow:hidden;padding:0}\n.sketch-photo{container-type:size;margin:2px 0 0!important;min-height:0;overflow:hidden}\n.sketch-crop{position:relative;width:min(100cqw,calc(100cqh * 1120 / 695));aspect-ratio:1120/695;overflow:hidden;flex:none}\n.sketch-crop img{position:absolute;inset:auto 0 auto 0;top:calc(-100% * 5 / 695);width:100%;height:auto;max-height:none;object-fit:initial}\n.sketch-photo button{position:absolute;right:4px;bottom:4px;font-size:clamp(10px,2.7cqw,13px);padding:4px 7px;min-height:23px;background:#142438e8}\n.scene-one .eq{display:flex;align-items:center;justify-content:center;white-space:nowrap;gap:.22em;padding:0;font-size:clamp(10px,3.2cqw,18px);line-height:1.1}\n.vibe-section{min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);padding-bottom:clamp(8px,2cqw,12px);border-top:1px solid #3a506b80}\n.vibe-header{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:2px 0;min-width:0}\n.vibe-header h3{margin:0;font-size:clamp(10px,3cqw,15px);line-height:1.1;white-space:nowrap}\n.vibe-header button{font-size:clamp(10px,2.8cqw,13px);padding:3px 7px;min-height:22px;flex-shrink:0;background:#142438}\n.vibe-scroll{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#8095ae #18283e;scroll-padding:5px;border:1px solid var(--line);border-radius:7px;background:#0e1a2c;padding:6px 9px;line-height:1.36;touch-action:pan-y}\n.vibe-scroll:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}\n.vibe-entry+.vibe-entry{border-top:1px solid #3a506b;margin-top:8px;padding-top:8px}\n.vibe-entry h4{margin:0 0 2px;font:650 clamp(10px,2.8cqw,14px)/1.2 system-ui,sans-serif;color:var(--gold)}\n.vibe-entry p{margin:0;font-size:clamp(10px,2.8cqw,14px);line-height:1.36;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}\n.vibe-translation{font-size:11px;color:var(--muted);margin:0 0 8px}\n#detail-modal{margin:auto;box-sizing:border-box;width:min(94vw,960px);max-width:94vw;max-height:92dvh;overflow:hidden;background:linear-gradient(155deg,var(--panel),var(--panel2));color:var(--ink);border:1px solid var(--line);border-radius:15px;padding:clamp(12px,2.5vw,24px);box-shadow:0 18px 70px #000b}\n#detail-modal::backdrop{background:#07101ce8}\n#detail-modal[open]{display:flex;flex-direction:column;gap:12px}\n#detail-modal .modal-head{display:flex;gap:10px;justify-content:space-between;align-items:center;flex:none;border-bottom:1px solid var(--line);padding-bottom:8px}\n#modal-title{margin:0;font:600 clamp(18px,4vw,25px)/1.15 Georgia,serif}\n#modal-close{flex:none;padding:6px 10px}\n#modal-body{min-height:0;max-height:calc(92dvh - 100px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#8095ae #18283e}\n#modal-body .vibe-entry h4{font-size:15px;margin-bottom:4px}\n#modal-body .vibe-entry p{font-size:clamp(14px,2.5vw,17px);line-height:1.55}\n#modal-body .vibe-entry+.vibe-entry{margin-top:16px;padding-top:16px}\n#modal-body .vibe-translation{font-size:13px}\n#modal-body img{display:block;width:auto;height:auto;max-width:100%;max-height:calc(92dvh - 104px);object-fit:contain;margin:auto}\n@media(max-height:700px) and (max-width:720px){.vibe-header{padding:1px 0}.vibe-header button{padding:2px 6px;min-height:20px}.vibe-scroll{padding:4px 6px}.vibe-section{padding-bottom:8px}.sketch-photo button{min-height:21px;padding:3px 6px}}\n";
const markup = "<div class=\"shell\">\n<section class=\"panel\" id=\"panelA\" aria-labelledby=\"left-title\">\n<header class=\"head\"><a class=\"btn\" href=\"/vizitka\" id=\"home\">‹ Zpět na vizitku</a><div class=\"headgroup\"><div class=\"kicker\">Jaroslav · Adventní vibe coding</div><h1 id=\"left-title\">Jak matematik kupuje stromek</h1></div></header>\n<div id=\"left\" class=\"body\" tabindex=\"0\" aria-label=\"Příběh scény\"></div>\n<nav class=\"nav\" aria-label=\"Scény\"><div class=\"navsteps\"><button type=\"button\" class=\"step\" data-scene=\"0\">1</button><button type=\"button\" class=\"step\" data-scene=\"1\">2</button><button type=\"button\" class=\"step\" data-scene=\"2\">3</button><button type=\"button\" class=\"step\" data-scene=\"3\">Finále</button></div><div class=\"navactions\"><button type=\"button\" id=\"prev\">‹ Zpět</button><button type=\"button\" class=\"primary\" id=\"next\">Dále ›</button></div></nav>\n</section>\n<section class=\"panel\" id=\"panelB\" aria-labelledby=\"right-title\"><header class=\"head\"><h2 id=\"right-title\">Původní náčrt</h2><button id=\"language\" type=\"button\" class=\"subtle\" aria-label=\"Zobrazit anglicky\">EN</button><span class=\"count\" id=\"count\">01 / 04</span></header><div class=\"body\" id=\"right\" tabindex=\"0\" aria-label=\"Ukázka scény\"></div></section>\n</div>\n<dialog id=\"detail-modal\" aria-labelledby=\"modal-title\"><header class=\"modal-head\"><h2 id=\"modal-title\"></h2><button type=\"button\" id=\"modal-close\">Zavřít</button></header><div id=\"modal-body\" data-vibe-messages tabindex=\"0\"></div></dialog>";
export function mountStromek(host,onBack,initialLanguage="cs",onLanguage){
 const root=host.shadowRoot??host.attachShadow({mode:"open"});
 root.innerHTML="<style>"+styles+"</style>"+markup;
 let language=initialLanguage==="en"?"en":"cs";
 const tr=text=>language==="en"?(english[text]??text):text;
 const original=new WeakMap();
 const normalize=s=>s.replace(/\s+/g," ").trim();
 function localizeStatic(){
   // Translate only static authored text/attributes. Dynamic model values use tr()/format().
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   for(let n=walker.nextNode();n;n=walker.nextNode()){
     if(n.parentElement?.closest("style,#right-title,#scheme,#graph,#minF,#verdict,#reason,#invitation,#language,#modal-title,[data-vibe-messages]"))continue;
     const source=original.get(n)??n.nodeValue??"";
     const key=normalize(source);
     if(Object.hasOwn(english,key)){original.set(n,source);n.nodeValue=language==="en"?english[key]:source;}
   }
   for(const el of root.querySelectorAll("[aria-label],img[alt]")){
     if(el.id==="hit"||el.id==="language")continue;
     for(const attr of ["aria-label","alt"]){
       if(!el.hasAttribute(attr))continue;
       // An attribute's original is independent of other attributes on the same element.
       const memo=el.getAttribute("data-cs-"+attr)??el.getAttribute(attr);
       if(Object.hasOwn(english,memo)){el.setAttribute("data-cs-"+attr,memo);el.setAttribute(attr,tr(memo));}
     }
   }
 }

"use strict";
const sketch="/vizitka-assets/stromek/puvodni_nacrt.webp", finalPhoto="/vizitka-assets/stromek/stromek_final.webp";
const $=id=>root.getElementById(id);
const left=$('left'),right=$('right'),modal=$('detail-modal'),modalBody=$('modal-body');
let modalKind=null,modalTrigger=null;
// Native dialog supplies modal focus containment and Escape; the trigger receives focus on close.
function renderMessages(container){
 const ratio=container.scrollTop/Math.max(1,container.scrollHeight-container.clientHeight);
 container.replaceChildren();
 if(language==='en'){
  const note=document.createElement('p');note.className='vibe-translation';note.textContent=tr('Původní české příspěvky');container.append(note);
 }
 vibeMessages.forEach((entry,i)=>{
  const article=document.createElement('article');article.className='vibe-entry';article.lang=language;
  const title=document.createElement('h4');title.textContent=(language==='en'?'Contribution ':'Příspěvek ')+(i+1);
  const text=document.createElement('p');text.textContent=entry[language];article.append(title,text);container.append(article);
 });
 container.scrollTop=ratio*Math.max(0,container.scrollHeight-container.clientHeight);
}
function renderModal(){
 if(modalKind==='vibe'){$('modal-title').textContent=tr('Vibe coding – 4 příspěvky');renderMessages(modalBody)}
 else if(modalKind==='sketch'){
  $('modal-title').textContent=tr('Zvětšený náčrt');const img=document.createElement('img');img.src=sketch;img.alt=tr('Autentický ruční náčrt stromku u levé zdi, s rozměry a nerovnicemi');modalBody.replaceChildren(img);
 }
}
function openDetail(kind,trigger){
 modalTrigger=trigger;modalKind=kind;renderModal();modal.showModal();modalBody.scrollTop=0;$('modal-close').focus();
}
$('modal-close').onclick=()=>modal.close();
modal.addEventListener('close',()=>{modalKind=null;modalBody.replaceChildren();if(modalTrigger?.isConnected)modalTrigger.focus({preventScroll:true});modalTrigger=null});
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
$('language').onclick=()=>onLanguage?.(language==='en'?'cs':'en');
const titles=['Původní náčrt','Graf a orientační tabulka','Od náčrtu k instalaci','Hotový stromek'];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const format=n=>Number.isFinite(n)?Number(n.toFixed(2)).toLocaleString(language==='en'?'en-GB':'cs-CZ',{maximumFractionDigits:2}):'—';
let scene=0,L=150,F=20,rows=0,running=false,frame=0,runToken=0,blink=false,dragId=null;
function evaluate(l=L,f=F){return evaluateGeometry(l,f)}
function stop(){
 runToken++;cancelAnimationFrame(frame);running=false;blink=false;
 const hit=$('hit');if(dragId!==null&&hit?.hasPointerCapture?.(dragId)){try{hit.releasePointerCapture(dragId)}catch{}}
 dragId=null;
}
function goto(i){i=clamp(i,0,3);if(i===scene&&left.children.length)return;stop();scene=i;render()}
function render(){
 root.querySelectorAll('.step').forEach((el,i)=>{el.classList.toggle('active',i===scene);el.setAttribute('aria-current',i===scene?'step':'false')});
 $('prev').disabled=scene===0;$('next').disabled=scene===3;$('right-title').textContent=tr(titles[scene]);$('count').textContent='0'+(scene+1)+' / 04';
 left.className='body';right.className='body';$('panelB').classList.toggle('scene-one',scene===0);left.scrollTop=right.scrollTop=0;
 if(scene===0){left.classList.add('geneze');left.innerHTML='<p class="quote"><span>„Takhle to dnes ráno vzniklo…</span><span>…a potom – prostě jsem se u&nbsp;snídaně cítil ve&nbsp;vibe-formě.“</span></p><p class="intro">1. prosince 2026. Jak velký stromek se vejde pod strop, aniž by jeho nejnižší rozvětvení kolidovalo s&nbsp;úchytem na horní hraně květináče?</p><div class="kpis">'+[['Strop','246 cm'],['Stolek','50 cm'],['Květináč','26 cm'],['Rezerva na špičku','34 cm']].map(([a,b])=>a==='Květináč'?'<div class="kpi kpi-split"><div><span class="label">Květináč</span><strong>26 cm</strong></div><div><span class="label">Zanoření</span><strong>15–19 cm</strong></div></div>':'<div class="kpi"><span class="label">'+a+'</span><strong>'+b+'</strong></div>').join('')+'</div><p class="gold" style="font-family:Georgia,serif;font-style:italic">Minimální zanoření doplněno na podnět AI.</p>';
 right.innerHTML='<figure class="photo sketch-photo"><div class="sketch-crop"><img alt="Autentický ruční náčrt stromku u levé zdi, s rozměry a nerovnicemi" src="'+sketch+'"></div><button id="zoom-sketch" type="button" aria-label="Zvětšit původní náčrt">Zvětšit ↗</button></figure><div class="eq">C₁ = 246 − 50 − (26 − 19) − 34 = <strong>155 cm</strong></div><section class="vibe-section" aria-labelledby="vibe-title"><header class="vibe-header"><h3 id="vibe-title">Vibe coding · 4 příspěvky</h3><button type="button" id="open-vibe" aria-label="Otevřít celé vývojové vlákno">Celý vibe ↗</button></header><div class="vibe-scroll" id="vibe-scroll" data-vibe-messages tabindex="0" role="region" aria-label="Příspěvky z vývojového vlákna"></div></section>';
 renderMessages($('vibe-scroll'));$('zoom-sketch').onclick=e=>openDetail('sketch',e.currentTarget);$('open-vibe').onclick=e=>openDetail('vibe',e.currentTarget);
 }
 if(scene===1){left.classList.add('modelA');right.classList.add('modelB');left.innerHTML='<div class="mathline">L ≤ 155 · F ≥ max(15, L − 136)</div><div class="twocol"><div class="schemehost"><svg id="scheme" viewBox="0 0 156 272" role="img" aria-label="Stromek u zdi vlevo na stolku v květináči"></svg></div><div class="controlcol"><div class="control measure-L"><label for="rangeL">Délka bez špičky · L</label><div class="fieldline"><input id="numL" type="number" step="any" min="0" aria-label="Délka L v centimetrech"><span class="unit">cm</span></div><input id="rangeL" type="range" min="120" max="160" step="0.01" aria-label="Délka L"></div><div class="control measure-F"><label for="rangeF">Volný kmen · F</label><div class="fieldline"><input id="numF" type="number" step="any" min="0" aria-label="Volný kmen F v centimetrech"><span class="unit">cm</span></div><input id="rangeF" type="range" min="0" max="40" step="0.01" aria-label="Volný kmen F"></div><div class="interval" id="status" role="status" aria-live="off" aria-atomic="true">Minimum F<strong id="minF"></strong><div id="verdict" class="verdict"></div><div id="reason" class="small muted"></div></div></div></div>';
 right.innerHTML='<div class="twocol"><div class="graphcol"><div class="graphhost"><svg id="graph" viewBox="0 0 170 183" role="group" aria-label="Graf přípustné oblasti L a F"></svg></div><div class="graphfoot"><span id="invitation">Výpočet…</span><button id="replay" type="button">↻ Znovu</button></div></div><div class="tablecol"><h3>Orientační hodnoty</h3><table aria-label="Diskrétní hodnoty v centimetrech"><thead><tr><th>L</th><th>F</th><th>OK</th><th>d</th></tr></thead><tbody id="tablebody"></tbody></table><span class="small muted">Všechny údaje v cm.</span></div></div>';
 createGraph();bindModel();
 }
 if(scene===2){left.classList.add('horizont');right.classList.add('horizont');left.innerHTML='<h2>Dnes metr. Zítra?</h2><div class="pipeline"><div class="pipe"><i>1</i><div><strong>Metr a kalkulačka</strong><p>Změřit L a F, vyhodnotit rozměry.</p></div></div><div class="pipe"><i>2</i><div><strong>Fotografie místo metru</strong><p>Odhad z fotografie s předmětem známé velikosti.</p></div></div><div class="pipe"><i>3</i><div><strong>Pověřit agenta</strong><p>Předat náčrt a termín převzetí. Ostatní zařídit.</p></div></div></div><p class="future">Druhá a třetí možnost jsou představou další automatizace.</p>';
 right.innerHTML='<div class="pipeline"><div class="pipe"><i>01</i><div><strong>Náčrt + termín</strong><p>Vstup od člověka.</p></div></div><div class="pipe"><i>02</i><div><strong>Model a výběr</strong><p>Rozměry, nabídky, vhodný stromek.</p></div></div><div class="pipe"><i>03</i><div><strong>Objednávka a doprava</strong><p>Domluvení termínu za schválených podmínek.</p></div></div><div class="pipe"><i>04</i><div><strong>Zazvonění u dveří</strong><p>Stromek dorazí, následuje instalace.</p></div></div></div><p class="future" style="text-align:center">Hypotetická agentická služba, nikoli hotový produkt.</p>';
 }
 if(scene===3){left.classList.add('finaltext');left.innerHTML='<h2>Od náčrtu ke stromku</h2><p>Ranní náčrt, dvě nerovnice a funkční pomůcka na tržiště.</p><p class="point"><span>Technologie přestávají být limitem realizovatelnosti.</span><span>Limitem je naše představivost.</span></p><p class="muted">A co kdyby příště stačil náčrt a termín, kdy jste doma?</p><div class="links"><a class="btn" href="https://adventni-vibe-coding.vercel.app/" target="_blank" rel="noopener">Původní web ↗</a><a class="btn" href="https://cz.linkedin.com/posts/drobekj_adventn%C3%AD-vibe-coding-jak-vybrat-v%C3%A1no%C4%8Dn%C3%AD-activity-7533460622450069504-G9C9" target="_blank" rel="noopener">LinkedIn ↗</a></div>';
 right.innerHTML='<figure class="photo"><img src="'+finalPhoto+'" alt="Skutečný ozdobený vánoční stromek instalovaný na stolku při levé zdi"></figure>';
 }
 localizeStatic();
 if(scene===1)startAuto();
}
function drawScheme(){
 let el=$('scheme');if(!el)return;
 const e=evaluate(),l=clamp(Number.isFinite(L)?L:150,0,180),f=clamp(Number.isFinite(F)?F:20,0,l),s=.94,Y=a=>259-a*s,base=Y(0),table=Y(50),rim=Y(76),bottom=Y(76-clamp(Number.isFinite(e.m)?e.m:Math.max(15,l-136),15,19)),hi=bottom-l*s,lo=bottom-f*s,ceiling=Y(246),limit=Y(212),tip=hi-34*s,cx=64;
 // Fixed wall, floor, table and pot. Tree coordinates are in the same scale.
 let foliage='';let crown=Math.max(0,lo-hi);
 for(let i=0;i<5;i++){let y=hi+crown*i/5, y2=hi+crown*(i+1)/5, spread=9+i*7;foliage+='<path d="M'+cx+' '+y+' L'+(cx-spread)+' '+y2+' H'+(cx+spread)+' Z" fill="'+(i%2?'#497e5a':'#3e7954')+'" stroke="#8ab291" stroke-width=".5"/>'}
 // Silver glass ornament: pointed upper bulb, round lower bulb and a short mounting collar.
 const ty=t=>tip+(hi-tip)*t;
 const topperD='M'+cx+' '+tip+
   ' C'+(cx+1.1)+' '+ty(.11)+' '+(cx+1.7)+' '+ty(.22)+' '+(cx+3.1)+' '+ty(.31)+
   ' C'+(cx+5.25)+' '+ty(.40)+' '+(cx+5.3)+' '+ty(.51)+' '+(cx+2.35)+' '+ty(.57)+
   ' C'+(cx+1.5)+' '+ty(.60)+' '+(cx+1.65)+' '+ty(.63)+' '+(cx+4)+' '+ty(.66)+
   ' C'+(cx+8)+' '+ty(.72)+' '+(cx+7.7)+' '+ty(.85)+' '+(cx+3.1)+' '+ty(.89)+
   ' L'+(cx+2.65)+' '+ty(.92)+' V'+hi+' H'+(cx-2.65)+' V'+ty(.92)+
   ' L'+(cx-3.1)+' '+ty(.89)+
   ' C'+(cx-7.7)+' '+ty(.85)+' '+(cx-8)+' '+ty(.72)+' '+(cx-4)+' '+ty(.66)+
   ' C'+(cx-1.65)+' '+ty(.63)+' '+(cx-1.5)+' '+ty(.60)+' '+(cx-2.35)+' '+ty(.57)+
   ' C'+(cx-5.3)+' '+ty(.51)+' '+(cx-5.25)+' '+ty(.40)+' '+(cx-3.1)+' '+ty(.31)+
   ' C'+(cx-1.7)+' '+ty(.22)+' '+(cx-1.1)+' '+ty(.11)+' '+cx+' '+tip+' Z';
 const dim=(x,y1,y2,color,label)=>'<path d="M'+x+' '+y1+'V'+y2+'M'+(x-3)+' '+y1+'H'+(x+3)+'M'+(x-3)+' '+y2+'H'+(x+3)+'" stroke="'+color+'" stroke-width="1" fill="none"/><text x="'+(x+4)+'" y="'+((y1+y2)/2+3)+'" fill="'+color+'" font-size="9" font-weight="650">'+label+'</text>';
 el.innerHTML='<defs><linearGradient id="topperSilver" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#8696aa"/><stop offset="27%" stop-color="#f8fbff"/><stop offset="56%" stop-color="#dfe8f3"/><stop offset="85%" stop-color="#a7b6c8"/><stop offset="100%" stop-color="#e4ecf7"/></linearGradient></defs><rect x="3" y="'+ceiling+'" width="11" height="'+(base-ceiling)+'" fill="#62758a" stroke="#92a1b3"/><path d="M14 '+ceiling+'H149M3 '+base+'H149" stroke="#c3ccda" stroke-width="1.25"/><text x="17" y="'+(ceiling+10)+'" fill="#a9bdd4" font-size="8">'+tr("strop")+'</text><path d="M17 '+limit+'H147" stroke="#a9bdd4" stroke-dasharray="3 3"/><rect x="29" y="'+table+'" width="70" height="'+(base-table)+'" fill="#82533d" stroke="#bd8c68"/><path d="M37 '+rim+'H91L84 '+table+'H44Z" fill="#c0a08a" stroke="#d6b9a2"/><path d="M'+cx+' '+bottom+'V'+hi+'" stroke="#a27c54" stroke-width="3"/>'+foliage+'<path id="tree-tip" d="'+topperD+'" fill="url(#topperSilver)" stroke="#dbe5f0" stroke-width=".55"/>'+(tip<ceiling-1e-8?'<path id="tip-overshoot" d="M'+cx+' '+tip+'V'+ceiling+'" stroke="#ff8c84" stroke-width="1.8" stroke-linecap="round"/>':'')+'<path d="M37 '+rim+'H91L84 '+table+'H44Z" fill="#b8957b" fill-opacity=".26" stroke="#d6b9a2"/><path d="M'+cx+' '+rim+'V'+bottom+'" stroke="#e9c593" stroke-width="2.5" stroke-dasharray="2 2"/>'+dim(104,hi,bottom,'#81c9fa','L')+dim(115,lo,bottom,'#edc77a','F')+''+dim(132,ceiling,limit,'#a9bdd4','34')+dim(132,rim,table,'#a9bdd4','26')+dim(132,table,base,'#a9bdd4','50')+'<text x="64" y="270" text-anchor="middle" fill="#a9bdd4" font-size="8">'+tr("podlaha")+'</text>';
}
const x0=22,y0=15,w=140,gx=l=>x0+(l-120)*w/40,gy=f=>y0+w-f*w/40;
function createGraph(){
 let el=$('graph'),grid='';
 for(let i=0;i<=40;i++){const stroke=i%5===0?'#687c8580':'#b0c1c51e';grid+='<path d="M'+(x0+i*3.5)+' '+y0+'V155 M'+x0+' '+(y0+i*3.5)+'H162" stroke="'+stroke+'" stroke-width=".45"/>'}
 el.innerHTML='<rect x="22" y="15" width="140" height="140" fill="#391f2b"/><path d="M22 15H144.5V88.5L130.5 102.5H22Z" fill="#315744"/>'+grid+'<path d="M22 102.5H130.5L144.5 88.5V15" stroke="#91dd9b" fill="none" stroke-width="1.4"/><path d="M22 15V155H162" stroke="#cdd8e4" fill="none"/>'+[0,15,25,40].map(n=>'<text x="18" y="'+(gy(n)+3)+'" text-anchor="end" fill="#a9bdd4" font-size="8.5">'+n+'</text>').join('')+[120,140,160].map(n=>'<text x="'+gx(n)+'" y="167" text-anchor="middle" fill="#a9bdd4" font-size="8.5">'+n+'</text>').join('')+'<text x="144.5" y="10" text-anchor="middle" fill="#90db9a" font-size="9">155</text><text x="22" y="9" fill="#eef3f8" font-size="10">F</text><text x="162" y="179" fill="#eef3f8" text-anchor="end" font-size="10">L</text><text id="fit-label" x="35" y="34" fill="#b0e8b8" font-size="9">Vyhovuje</text><path id="guides" fill="none" stroke="#edc77a" stroke-width=".9" stroke-dasharray="3 2"/><circle id="dot" r="4.3" stroke="#eef3f8" stroke-width="1.4"/><circle id="hit" r="11" fill="transparent" tabindex="0" role="button" aria-label="Pohyblivý bod, ovládejte šipkami" style="touch-action:none;cursor:grab"/>';
 const hit=$('hit');hit.addEventListener('pointerdown',e=>{if(running)return;dragId=e.pointerId;hit.setPointerCapture(e.pointerId);hit.focus();e.preventDefault()});
 hit.addEventListener('pointermove',e=>{if(dragId!==e.pointerId||running)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse());const l=clamp(Math.round(120+(p.x-x0)/3.5),120,155),f=clamp(Math.round((155-p.y)/3.5),Math.max(15,l-136),40);L=l;F=f;sync()});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])hit.addEventListener(type,e=>{if(dragId===e.pointerId)dragId=null});
 hit.addEventListener('keydown',e=>{const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!delta||running)return;e.preventDefault();e.stopPropagation();L=clamp(Math.round(L)+delta[0],120,155);F=clamp(Math.round(F)+delta[1],Math.max(15,L-136),40);sync()});
}
function createRows(){
 $('tablebody').innerHTML=nodes.map(([l,f],i)=>{const e=evaluate(l,f);return '<tr class="pending" data-i="'+i+'"><td>'+l+'</td><td>'+f+'</td><td class="good">✓</td><td>'+format(e.m)+(e.d===e.m?'':'–'+format(e.d))+'</td></tr>'}).join('');
}
function printRow(i){const tr=root.querySelector('[data-i="'+i+'"]');if(tr){tr.className='new';rows=Math.max(rows,i+1)}}
function sync(editing=null){
 if(scene!==1)return;
 let e=evaluate();
 const live=$('status');if(live.getAttribute('aria-live')!==(running?'off':'polite'))live.setAttribute('aria-live',running?'off':'polite');
 for(const [k,v,a,b] of [['L',L,120,160],['F',F,0,40]]){
   const num=$('num'+k),range=$('range'+k);if(editing!==num)num.value=Number.isFinite(v)?Number(v.toFixed(2)):'';
   range.step=running?"0.01":"1";if(Number.isFinite(v))range.value=clamp(v,a,b);
   num.disabled=range.disabled=running;
 }
 $('minF').textContent=e.len?format(e.m)+' cm':'—';$('verdict').textContent=tr(e.ok?'✓ Vyhovuje':'✕ Nevyhovuje');$('verdict').className='verdict '+(e.ok?'good':'bad');$('reason').textContent=e.ok?tr('Zanoření')+' '+format(e.m)+(e.d===e.m?'':'–'+format(e.d))+' cm':tr(e.reason);
 $('invitation').textContent=tr(running?'Výpočet…':(!Number.isFinite(L)||!Number.isFinite(F)||L<120||L>160||F<0||F>40?'Mimo výřez grafu.':'Zkuste interpolovat!'));$('fit-label').textContent=tr('Vyhovuje');$('replay').disabled=running;
 drawScheme();
 let inPlot=Number.isFinite(L)&&Number.isFinite(F)&&L>=120&&L<=160&&F>=0&&F<=40;
 const px=gx(clamp(Number.isFinite(L)?L:120,120,160)),py=gy(clamp(Number.isFinite(F)?F:0,0,40));
 for(const id of ['dot','hit']){const el=$(id);el.setAttribute('cx',px);el.setAttribute('cy',py);el.style.visibility=inPlot?'visible':'hidden'}
 $('dot').setAttribute('fill',blink||!e.ok?'#ff6464':'#63d98b');$('guides').setAttribute('d',inPlot?'M'+px+' 155V'+py+'H22':'');const hit=$('hit');hit.setAttribute('aria-label',(language==='en'?'Point L ':'Bod L ')+format(L)+', F '+format(F)+(language==='en'?'; use arrow keys':'; šipky'));hit.setAttribute('aria-disabled',running?'true':'false');hit.setAttribute('tabindex',running||!inPlot?'-1':'0');
}
function bindModel(){
 for(const k of ['L','F']){
  $('range'+k).addEventListener('input',ev=>{if(running)return;const v=ev.target.valueAsNumber;k==='L'?L=v:F=v;sync()});
  $('range'+k).addEventListener('change',ev=>{if(running)return;const v=Math.round(ev.target.valueAsNumber);k==='L'?L=v:F=v;sync()});
  $('num'+k).addEventListener('input',ev=>{if(running)return;const v=ev.target.valueAsNumber;k==='L'?L=v:F=v;sync(ev.target)});
  $('num'+k).addEventListener('blur',()=>sync());
 }
 $('replay').addEventListener('click',startAuto);
}
function startAuto(){
 stop();let token=runToken;rows=0;createRows();running=true;[L,F]=nodes[0];blink=false;sync();
 // First row flashes in place; every following node is reached on its straight connecting segment.
 if(motion.matches){nodes.forEach((p,i)=>printRow(i));[L,F]=nodes.at(-1);running=false;sync();return}
 const segment=480,pause=145,firstPause=170;let start=performance.now(),lastPrinted=-1;
 function tick(now){
   if(token!==runToken||scene!==1)return;
   let t=now-start, target=-1;
   if(t<firstPause){[L,F]=nodes[0];target=0;blink=t<110}
   else{
     let dt=t-firstPause,i=Math.floor(dt/(segment+pause))+1;
     if(i>=nodes.length){target=nodes.length-1;[L,F]=nodes.at(-1);blink=false;running=false}
     else{let u=dt%(segment+pause),q=Math.min(1,u/segment),a=nodes[i-1],b=nodes[i];L=a[0]+(b[0]-a[0])*q;F=a[1]+(b[1]-a[1])*q;target=u>=segment?i:i-1;blink=u>=segment&&u<segment+110}
   }
   for(let j=lastPrinted+1;j<=target;j++){printRow(j);lastPrinted=j}
   sync();if(running)frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
}
root.querySelectorAll('.step').forEach(b=>b.onclick=()=>goto(+b.dataset.scene));$('prev').onclick=()=>goto(scene-1);$('next').onclick=()=>goto(scene+1);

function setLanguage(nextLanguage){
 language=nextLanguage==='en'?'en':'cs';
 host.setAttribute('lang',language);
 $('home').setAttribute('href',language==='en'?'/vizitka?lang=en':'/vizitka');
 const langButton=$('language');langButton.textContent=language==='en'?'CZ':'EN';langButton.setAttribute('lang',language==='en'?'cs':'en');langButton.setAttribute('aria-label',language==='en'?'Show in Czech':'Zobrazit anglicky');
 if(scene===0)renderMessages($('vibe-scroll'));
 if(modal.open)renderModal();
 $('right-title').textContent=tr(titles[scene]);
 localizeStatic();
 if(scene===1)sync();
}
$('home').addEventListener('click',e=>{
 if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
 e.preventDefault();stop();onBack(language);
});
let interrupted=false;
function onPageHide(){interrupted=scene===1&&running;stop()}
function onPageShow(){if(interrupted&&scene===1){interrupted=false;startAuto()}}
function onKey(e){
 const target=e.composedPath?.()[0]??e.target;
 if(modal.open||e.defaultPrevented||target?.closest?.('input,button,[role=button],a,textarea,select,[contenteditable],.vibe-scroll,#modal-body'))return;
 if(e.key==='ArrowRight'&&scene<3){e.preventDefault();goto(scene+1)}
 if(e.key==='ArrowLeft'&&scene>0){e.preventDefault();goto(scene-1)}
}
function onMotion(e){
 if(e.matches&&scene===1&&running){stop();nodes.forEach((p,i)=>printRow(i));[L,F]=nodes.at(-1);sync()}
}
window.addEventListener('pagehide',onPageHide);
window.addEventListener('pageshow',onPageShow);
window.addEventListener('keydown',onKey);
motion.addEventListener?.('change',onMotion);
render();setLanguage(language);
return {setLanguage,destroy(){
 if(modal.open)modal.close();stop();window.removeEventListener('pagehide',onPageHide);window.removeEventListener('pageshow',onPageShow);
 window.removeEventListener('keydown',onKey);motion.removeEventListener?.('change',onMotion);
 root.replaceChildren();
}};

}
