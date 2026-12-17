# Prstoklady počítá matematika / Score Fingering Lab
- Slug: `prstoklady`; detail `/vizitka/prstoklady`.
- Verze: 1.0 FINAL, 16. 12. 2026.
- Stav: **HUMAN APPROVED – definitivní obsahová předávka k implementaci.** Schváleno HUMAN 16. 12. 2026: V6 včetně rozšířeného promptového pozadí, publikační práva, dostupnost externích odkazů a katalogové statistiky; výslovně povoleno pokračovat bez hudební interpretace. Nejde o schválení produkčního nasazení.
- Tento soubor je jediný aktuální obsahový kontrakt; nahrazuje všechny starší DRAFTy a iterace 1–5 i neopravenou V6. Řídicí specifikace: `VIZITKA_B16_SPEC.md` v1.0 z 16. 12. 2026. `demo/index.html` vychází z posledního HUMAN schváleného funkčního HTML prototypu V6; v této kompletační revizi je upraveno pouze promptové pozadí. Referenční vzhled a chování, nikoli povinnost převzít jeho kód.
- Předávací trasa: Prstoklady → Prstoklady – www → **WWW – Drobek Portfolio / VIZITKA**. Tento definitivní ZIP je určen k implementaci. Nyní nezasahovat do produkce. Na líci zůstává dříve schválený titul „Prstoklady počítá matematika“; nové znění v záhlaví detailu jej nemění.

## Záměr a návštěvnická cesta
- Hlavní sdělení: dlouhodobá hudební potřeba se v okamžiku abstrakce stala matematickým problémem, jehož formalizace a validace přinesly funkční hudební oporu. Autor je HUMAN doménový expert a iniciátor abstrakce, pravidel a kritérií; AI pomáhá s formalizací, implementací, orchestrace a testováním. Technologie nejsou protagonistou. Netvrdit, že celý kód či matematické věty vytvořil HUMAN bez AI.
- Návštěvník pochopí původ potřeby, význam přechodové pětice, úsporu lidské anotace třídami ekvivalence, společný vývoj algoritmu a kritéria, pluralitu optimálních řešení a návrat k hudbě. Pointa je groteska, nikoli skutečný nový výsledek měření. Podrobnější matematika je viditelná, ale není předpokladem porozumění.
- A = příběh v první osobě, B = důkaz/exponát/interakce; šest synchronizovaných dvojic A0/B0 až A5/B5 (viditelná čísla 01–06). Vždy jen jedna dvojice. Krokování, přímá navigace, žádný automatický přechod mezi hlavními scénami. Základní průchod přibližně minuta; důraz 10/30/10/25/15/10 %, nikoli časový limit. V závěru reálný editor a později hudební interpretace. Nezavádět další scény o HR nebo školství.

## Společná kompozice, typografie a prostor
- Přesně dva rovnocenné bloky, desktop A vlevo a B vpravo, mobil A nad B. B16 geometrie: referenční mobil 390×844 → 370×402 každý; nejmenší 360×640 → 340×300; mobilní mezera 8, okraje 10/14/18 CSS px podle kontraktu. Desktop od 721 px: šířka min((W−28)/2,(H−32)×370/402), výška šířka×402/370. Zachovat existující portfoliový layout. Žádné povinné rolování, vnější záhlaví/patička či třetí panel. Při zvětšení textu zpřístupnit interní scroll, nikoli skrytí obsahu.
- A záhlaví: vlevo trvale `‹ Zpět na vizitku`, uprostřed **jednořádkový** „Prstoklady servíruje matematika / Score fingering lab“, vpravo kompaktní pauza pohybu `Ⅱ` / `▶`. Řetězec je skutečně v témže řádku jako tlačítko návratu, nikoli mezi označením scény a nadpisem. B záhlaví: vlevo `01 / 06 · Autentické partitury` atd., vpravo `Zvuk: vyp.` / `Zvuk: zap.`. Velikost písma záhlaví A a B sjednotit při každém viewportu; na úzkém mobilu adaptovat společnou velikost a mezery, aby A zůstalo na jediném řádku, nekrýt tlačítka. 
- A obsah: malé zlaté označení scény, bezprostředně pod ním jednotný serif nadpis, pod ním sans-serif text; motto/citát se zlatou levou linkou a výrazným vertikálním odstupem. Dole 01–06 a samostatný řádek `← Předchozí` / `1 / 6` / `Dále →`; v 06 `Znovu ↻`. B obsah: jednotná hierarchie serif nadpisů o stupeň menších než A, obraz/exponát, formule a vysvětlení, dole místní ovládání. Při každém přepnutí zůstávají oba bloky na svém místě. Dlouhé titulky mohou přirozeně zalomit, ne ořezat.
- Vizuál V6: #101c30 navy s jemným gradientem, #3a506b okraj, #eef3f8 hlavní text, #a9bdd4 sekundární, #edc77a zlatý akcent, zelenomodrá pro abstrakci a HUMAN validaci. Aktivní tlačítka zlatá; zvýraznění neinteraktivní abstrakce nesmí vypadat jako aktivní tlačítko. Georgia nebo odpovídající serif, text system sans. V6 je schválená kompozice, změny pouze pro skutečnou čitelnost na cílových rozměrech. 
- Pozadí A: **hustý, bohatý proud autentických modrých HUMAN promptových bublin** ve všech šesti stavech, různé směry, dráhy, délky, časování, útržky lze zachytit, nelze pohodlně přečíst vše. Dadaistická podprahová stopa AI asistovaného vývoje, ne hlavní sdělení. V6 intenzita mezi V4 a V5 (`opacity .43`, maskování středu a barvy dle demo), zachovat kontrast a nerušit foreground; tlačítka vždy nad pozadím. Výslovný HUMAN požadavek: výrazně bohatší autentický obsah a hustší pokrytí celého pozadí než pracovní výběr 16 úryvků. Kompletační revize: 57 fragmentů, 28 současných bublin ve 14 dvojitých řádcích, obměna na hranici animačního cyklu; zachována opacity .43 a maska V6. Z původního JSON archivu vybrat skutečné uživatelské prompty vztahující se k projektu, anonymizovat a odfiltrovat citlivé/provozní části; nevymýšlet výplně a nepublikovat celý soukromý archiv. Vzor v `assets/prompts.json` včetně provenience. Pomalý drift přibližně 18–23 s, různý směr/posun, možnost zastavit, aria-hidden, bez fokusu, reduced motion statický. Zachovat V6 intenzitu i při navýšení počtu fragmentů. 

## A — blok nahoře / vlevo
Následující texty jsou závazné; interpunkce a wording odpovídají poslednímu schválenému náhledu. Identifikátory A0–A5 jsou interní; návštěvník vidí čísla 01–06.

### A0 / 01 · Potřeba
- Nadpis: **Legato v akordech - výzva pro varhaníka**
- Text: „Prstoklady jsou významná pomoc, kdo je ale udělá pro 700 čistých partitur? Kolem devadesátky mi došly síly…“
- Motto: „Potřeba. Představivost. Abstrakce. Zhmotnění.“

### A1 / 02 · Abstrakce
- Nadpis: **Podvědomí aktivované potřebou**
- Text: „Hudební poptávka zareagovala na technologickou nabídku strojového učení a umělé inteligence. Predikce nestačila. Rozhodující bylo uchopit vlastní hudební intuici jako matematický problém.“
- Motto: „Zastavit se a naskenovat krok po kroku lidské generování prstokladu.“
- Schéma `Potřeba + AI / ML → Abstrakce`, poslední uzel zelenomodrý (ne tlačítko).

### A2 / 03 · D* katalog
- Nadpis: **Škálování anatomických možností**
- Text: „Různé konfigurace ruky se stejnou geometrií a přiřazením prstů sdílejí anatomické hodnocení ve vhodně definované třídě ekvivalence – stačí vyhodnotit jejího reprezentanta. Symetrie umožňuje nasdílet hodnocení druhé ruce.“
- Motto (shodné písmo s ostatními): „Redukce objemu individuální lidské anotace“.
- Jednořádková formule `P ~_{D*} Q ⇔ κ(S(P))=κ(S(Q)) ∧ ρ_P=ρ_Q`. Žádný dodatečný řetězec „Geometrie + …“.

### A3 / 04 · Kritérium
- Nadpis: **Cesta je řetěz přípustných přechodových pětic - ale jak moc je legato?**
- Text: „Nejen algoritmus, ale i kritérium úspěchu se vyvíjelo. Vypočtený výsledek se vracel k interpretovi – a jeho hudební zkušenost měnila funkcionál - cukání v uších, zapletené prsty, všechno se zdanilo, pardon zpenalizovalo..“
- Motto: „Matematicky správně vyřešená úloha ještě nemusí být správně formulovanou úlohou.“ Žádné duplicitní „Cesta je řetěz…“ v těle.

### A4 / 05 · Generátor
- Nadpis: **Ideální prstoklad nemusí být jediný.**
- Text: „Exaktní optimalizace odhalila rovnocenné cesty, na které jsem při ruční práci nepřišel. Někdy překonala i mé dřívější řešení.“
- Čtyři řádky s pravostranným zlatým číslem:
  - `C⁽⁰⁾ · přípustné cesty` — `1,56 × 10³³`
  - `C⁽¹⁾ · minimum mdₚ` — `118 011 600`
  - `C⁽²⁾ · minimum aₚ` — `12`
  - `idx · reprezentant` — `1`
- Popisek: „EK100A-005 · RH · LK5A. Dvanáct cest stejně dobrých podle obou skóre.“ Žádné motto v A4.

### A5 / 06 · Human
- Nadpis: **Fungující hudební opora.**
- Text: „Matematika formuje algoritmus generující prstoklady. Často inspirující, někdy vítězné. Šikovný pomocník!“
- Motto: „Schopnost řešit problémy nelze zaměňovat za schopnost zručně vykonávat jednotlivé operace vedoucí k jejich řešení.“
- Tento obsah zůstane beze změny v průběhu editace, přetáčení skóre i první výherní hlášky v B. Teprve poté A5x.

### A5x / 06 · Human zásah
- Nadpis (replika generátoru): **Nepřípustná pětice, to není fér!**
- Vlastní schválený GIF `leva_ruka_malicek.gif` (levá ruka, malíček vlevo; 4 s), vedle něj HUMAN replika „Aha! Neměl jsi aktualizovaný katalog? Příště koukni zde.“ Slovo `zde` je odkaz na originální Tom & Jerry video přesně v čase 3:55, URL níže. Nepřebírat originální animaci ani zvuk.
- Formule `D* ⊊ D̃*` (symbolické rozšíření přípustného oboru).
- Závěrečný řádek: „Ještěže jsem si vzpomněl, jaká jsem vymyslel pravidla!“
- Stejné záhlaví a navigace jako ostatní A. Pointa je fikce a stylizovaná ilustrace, nikoli anatomický zákrok nebo reálná změna D*.

## B — blok dole / vpravo
### B0 / 01 — Autentické partitury
- Nadpis „Kolikrát je editovatelný papír?“; tři reálné ručně anotované partitury v mírně šikmém stohu, bez změny notového obsahu.
- Sada 1: EK108-003, EK249-001, EK260-001. Sada 2: EK36B-001, EK544-001, EK8-006 (`assets/*_annotated.webp`). Popisek „Šest autentických ukázek rukopisných prstokladů.“
- `Další ukázky →` střídá obě sady. `Zvětšit` otevře první partituru právě zobrazené sady v dočasném modálu; další jednotlivé detaily povoleny, pokud nenaruší návrh. Zavřít/Esc, návrat fokusu. 

### B1 / 02 — Od not k pěticím
- Nadpis „Plynulost přechodu mezi sousedními souzvuky? Neredukovaná přechodová pětice!“ (druhá věta na novém řádku, dle šířky).
- **Autentická partitura `score_2.webp` má prioritu: fit-to-width celou šířkou vnitřku B**, bez ořezu a bez deformace. Teprve schéma P–R–Q se zmenší podle zbývající výšky. Jen u nejmenšího mobilu, kde se všechny další prvky jinak nevejdou, lze partituru přiměřeně zmenšit. Právě tato oprava byla podmínkou poslední HUMAN akceptace. Žádné kolize se záhlavím ani spodním tlačítkem.
- Schéma pěti prstů (první sloupec 1–5, druhý MIDI): `P=(60,64,⊥,⊥,⊥)`, `R=(60,64,67,⊥,⊥)`, `Q=(⊥,64,67,⊥,⊥)`. Zvýraznit 60 v R. P, R, Q nad sloupci a šipky mezi nimi. Názorný příklad, ne extrakce skutečné trojice z EK100/A ani katalogově ověřený přechod; R není nový časový slot. 
- Jednořádková formule menším písmem `R = Q ∪ {(i,m) ∈ P⁻ : Q_i = ⊥ ∧ m ∉ S(Q)}`. Interpretace pětice jako množiny obsazených kontaktů; žádná dvojice `(P_i,Q_i)` vydávaná za R. Žádné R′ v názvu schématu. Podpis „P⁻: příchozí stav po explicitních předčasných uvolněních. Pětice jako množiny kontaktů (prst, MIDI).“
- Dole vpravo pouze `Zvětšit vrstvy` → `web_2.webp`; odstranit duplicitní P→R→Q v patičce. 

### B2 / 03 — Anatomický katalog
- Nadpis „Kolik ušetříme na mých rukách?“; klaviatura C–D a E–F: stejný horizontální rozestup bílých kláves, rozdílný MIDI interval; 2 půltóny / 1 půltón / stejná šířka na klaviatuře. Geometrie idealizovaná, ne měřená lidská anatomie.
- Pod schématem velká zlatá čísla **429 561 → 19 003**, popisky „pětic bychom museli anotovat“ a „po redukci na reprezentanty“.
- Samostatný řádek „Redukce anotační práce: **95,58 %**“.
- Samostatný řádek „I 19 003 je dost! Ale žádný strach, nejdůležitějších **155 392 / 5 119** už máme anotovaných!“
- Bez dalšího ovládání a nadbytečných metrik. Počty dodal HUMAN přímo; 95,58 % = 100(1−19003/429561), počet hypotetických individuálních anotací versus reprezentantů, nikoli měřený čas práce, přesnost modelu nebo velikost D* na jedné skladbě. Nevracet 863→550 ani 1726→550.

### B3 / 04 — Vývoj kritéria
- Nadpis „Legato je úplná prostupnost přípustnými neredukovanými přechodovými pěticemi.“ Jde o ideál v rámci modelu, nikoli obecnou definici hudebního legata.
- Cyklus 2×2: Funkcionál → Optimalizace → Prstoklad → HUMAN validace → Funkcionál. Aktivní uzel jemně zlatě zvýraznit. **Tři samostatné vertikální mezery**: nadpis–schéma, schéma–formule, formule–komentář (dle V6, ne slepené prvky). Tlačítko `Další krok cyklu →` a indikátor `1/4` … `4/4`.

| Podstav | Formule | Komentář |
|---|---|---|
| f0 Funkcionál | `min_lex(md_p,a_p,idx)` | Jak penalizovat ztrátu kontaktů a narušení vazby? |
| f1 Optimalizace | `min_lex(T,a_p,R,J,idx)` | Jak seřadit priority tak, aby hudba zněla jako legato? |
| f2 Prstoklad | `md_p↓ · a_p↓` | Vypočtený výsledek se vrací k interpretovi. |
| f3 HUMAN validace | `interpret → úprava funkcionálu` | Hudební zkušenost mění metriku: cukání v uších i zapletené prsty se zpenalizovaly. |

Přechod z f0 na f1 ukazuje změnu cíle z LK5A na NL2, nikoli jen výpočet téhož kritéria; nelze z toho dovozovat hudební převahu NL2. Šipky dolů jsou snaha minimalizovat, nikoli tvrzení, že každá revize zlepšuje oba funkcionály současně.

### B4 / 05 — Exaktní optimalizace
- Nadpis „Člověk vede...“, po dosažení posledního skóre „Generátor vítězí!“. Dva mechanické tříciferné číselníky GENERATOR / HUMAN, nižší je lepší; zlatý lem vede, pod válci `↓ nižší je lepší`, u vedoucího HUMAN `REFERENCE`, na konci u generátoru `WINNER!`. Pod tím štítky verzí, stručný komentář a viditelné omezení. `Další generátor →` (po posledním disabled) a reset `↻`.

| Stav | GENERATOR | HUMAN | Komentář |
|---|---:|---:|---|
| LK | 414 | 090 | Výchozí stav |
| LK1 | 234 | 090 | Primát ztrát kontaktů |
| LK3 | 216 | 090 | MIDI primární složka |
| LK5V | 270 | 090 | Vektorová větev – HUMAN odmítnuta |
| LK5A | 072 | 090 | Rozšířený přípustný obor |

- Povinný viditelný popisek „mdₚ · RH · 003 (generátor) / 005 (HUMAN DRAFT, diagnostické skóre). Historické revize, nikoli izolovaný experiment.“ Hodnoty z `assets/scores.json`, nikoli simulovaný solver. Zachovat neúspěšnou odbočku LK5V. Číselník stylem kufříkového zámku, pravý nejrychlejší (více otoček), prostřední méně, levý minimální pohyb (při nezměněné číslici stojí). 1–2 s, směr odpočtu při poklesu, opačný při 216→270. Krátká syntetická cvaknutí pouze při zapnutém zvuku. Bez hazardu, náhodnosti nebo skutečných peněz. Při zrychleném klikání nevrstvit animace; koncové hodnoty musí odpovídat datům. Po posledním kroku návštěvník přejde běžnou navigací do 06; úvodní B5 navazuje stejnou dvojicí skóre a hláškou.

### B5 / 06 — Skutečná aplikace, finále
- Úvod: „Generátor vítězí!“; GENERATOR 072, HUMAN 090; autentická partitura **před editací** `score_3.webp`; „♪ Hudební ukázka bude doplněna.“; „Závěr: skutečný editor, fiktivní souboj.“; `▶ Přehrát finále`, `Aplikace ↗`. Klik na partituru v klidovém stavu zvětší `web_3.webp` (před editací) či `web_5.webp` (po ní). Zachovat výrazné **vertikální mezery** mezi nadpisem, dvojicí ciferníků, partiturou a textem. Finále nevyvolávat při pouhém vstupu do scény, pouze vědomou akcí. 
- B5e (0–3,15 s): přehrát schválený `editor_3_na_4.gif` přesně jednou v původním časování 450/450/450/900/900 ms, tj. prodloužený detail 3→4. A5 beze změny, GENERATOR stále vítězí. GIF je ilustrace vzniklá podle autentických screenshotů, nikoli video skutečného UI. Skutečná editace je LH, K37, MIDI 51, kontakt p1:a0121, 3→4; nepotvrzená pracovní úprava v `web_5.webp`. 
- B5r (3,15–5,15 s): editace dokončena, vrátit `score_5.webp`; **HUMAN 090 → 071** mechanickým přetočením. A5 beze změny a původní výherní hláška v B zůstává, dokud se válce nezastaví.
- B5w (5,15–6,95 s): **„Člověk vítězí!“**, zlatý lem HUMAN; při zvuku zapnutém krátká vlastní výherní zvuková značka (5,40 s). A5 dosud beze změny. 
- B5w/A5x (od 6,95 s): teprve nyní změnit levý panel na vysvětlení, schválený GIF levého malíčku a inkluzi D* ⊊ D̃*. Pravý zůstane u autentické upravené partitury a vítězství člověka. Případná pulzace bez stroboskopu. `↻ Znovu` přehraje celé finále od začátku. Na displeji vždy při probíhajícím nebo ukončeném finále „Groteska: 071 je fiktivní. Skutečná změna 3 → 4 je v LH; historická skóre jsou RH.“
- **Hudební tečka zatím nedodána:** HUMAN dodá autentickou interpretaci EK100/A (100/A Jezu Kriste, Pane milý) v MP3/M4A/WAV. Pro nynější implementaci HUMAN výslovně schválil tichý stav bez hudební nahrávky; zachovat původní popisek; nevytvářet náhradní hudbu. Po dodání odsouhlasit střih a hlasitost; po skončení výherní zvukové značky plynule začne autentická hudba a zůstane partitura. Pouze po explicitním zapnutí zvuku a spuštění finále nebo samostatném vědomém kliknutí; žádný autoplay při vstupu do 06, žádný automatický loop hudby. Při odchodu či vypnutí zvuku okamžitě zastavit. Nahrávka nemá být vydávána za interpretaci neověřeného fiktivního řešení.
- Matematická pointa: exaktní optimum nemůže HUMAN překonat na témže oboru a podle stejného kritéria. Vtip je hypotetické rozšíření oboru, nikoli reálná LH editace s měřeným RH zlepšením. 071 je explicitní fikce. 

## Chování a vazby mezi A/B
| Výchozí stav | Akce/událost | Nový stav | Efekt |
|---|---|---|---|
| libovolný | klik 01–06, Předchozí/Dále | synchronní Ai/Bi | obnovit místní stav, zrušit animace a zvuky; žádný posun bloků |
| A5/B5* | Znovu v navigaci A | A0/B0 | nový průchod |
| A0/B0 | Další ukázky | A0/B0b | druhá trojice, další klik první |
| A0/B0, A1/B1, A5/B5 | Zvětšit / Zvětšit vrstvy / klik partitura | modál nad stejným párem | contain, Zavřít/Esc, focus trap a návrat na spouštěč |
| A3/B3f0…f3 | Další krok cyklu | A3/B3f(i+1 mod 4) | změna zvýraznění, formule a komentáře |
| A4/B4j | Další generátor | A4/B4(j+1) | mechanické válce, štítky, komentář, zvuk pouze opt-in |
| A4/B4j | reset | A4/B40 | 414/090, zrušení probíhajících efektů |
| A5/B5 | Přehrát finále | A5/B5e | editace 3→4 |
| A5/B5e | 3,15 s | A5/B5r | výsledná partitura a roll 090→071 |
| A5/B5r | 5,15 s | A5/B5w | Člověk vítězí!, po 250 ms zvuk výhry |
| A5/B5w | 6,95 s | A5x/B5w | až nyní vysvětlení a levá ruka; následně případná hudba |
| A5*/B5* | Znovu v B | A5/B5e | restart lokálního finále, bez souběžných timerů |
| libovolný | Zvuk zap/vyp | stejný stav | opt-in, vypnutí ihned ukončí aktuální audio |
| libovolný | pauza/reduced motion | statický ekvivalent | bubliny zastavené; ciferníky bez přetáčení; postery namísto GIF; finále staticky s výsledkem na vědomou akci |
| libovolný | Zpět na vizitku | /vizitka | zastavit všechny timery, pohyb a audio; při vstupu A0/B0 |

- Adaptace na 340×300: zmenšit relativní velikosti obrázků/schémat, písmo a mezery; žádný zásah do hlavních vět. Zvětšení obrázků a detailů na vyžádání. Navigaci a ovladače vždy zachovat. Větší mezery ve 4B a 6B se relativně zmenšují, nikdy se nenechají kolidovat prvky. Klávesnice, touch, Escape, viditelný focus, aria-current=step, textové ekvivalenty schémat. Při selhání assetu poster/alt a zachovat děj; při selhání audia tichý průchod. Žádný nový backend, iframe, tracking či nahrávání dat do aplikace. Při opětovném vstupu do scény čistý místní stav (u prohlížení papíru lze zachovat poslední vybranou sadu v témže průchodu, dle demo). 
- Prototyp je samostatný offline HTML s vloženými médii, tlačítko návratu simuluje. V portfoliu připojit existující router; nepoužívat alert. Technickou integraci, přístupnost a reakci na změnu reduced-motion za běhu ověřit v cílové implementaci. Prototyp není zdrojový solver ani webová aplikace Prstoklady.

## Odkazy a podklady
| ID | Text | Cíl | Chování |
|---|---|---|---|
| return | Zpět na vizitku | `/vizitka` | interní router |
| application | Aplikace ↗ | https://drobekj.tode.cz/score-fingering-lab/ | nové okno, noopener; ověřit aktuální adresu v projektu Prstoklady – www |
| inspiration | zde | https://www.youtube.com/watch?v=QpEfHVFilRc&t=235s | nové okno, přesně 3:55; pouze odkaz; ověřit dostupnost a čas v cílovém vlákně |
| details | Zvětšit / Zvětšit vrstvy | lokální assety dle scény | dočasné zvětšení |
| audio | budoucí hudební interpretace | zatím nedodána | opt-in, tichý fallback |

## Fakta a zdroje / matematická kontrola
| Tvrzení/metrika | Zdroj | Omezení |
|---|---|---|
| Původ potřeby, 700 čistých partitur, kolem devadesátky, ML → matematický obrat | HUMAN autobiografický výklad a schválené texty 16.12.2026 | osobní svědectví, nikoli měřená produktivita |
| D*, ekvivalence, 429 561→19 003; 155 392/5 119 | `Prstoklady_LK_formalni_jadro_rev6_20261122.md` §2; aktuální čísla výslovně dodána HUMAN v tomto vlákně 16.12.2026, odkaz https://chatgpt.com/s/t_6b22f20c6e5c819185227ddc22d1c0e1 | obsah sdíleného odkazu se nepodařilo načíst; počty nejsou nezávisle přepočteny z katalogu, aritmetika 95,58 % ověřena; čísla od HUMAN mají přednost před historickými z 1.11. |
| Konstrukce R a R′, funkcionály LK5A/NL2 | `Prstoklady_LK_formalni_jadro_rev6_20261122.md` §2–4; `Prstoklady_WWW_NL2_TECHNICKE_PREDANI_20261207.md` §1.1–1.6 | schematická ilustrace P/R/Q; NL2 nemá dokončenou hudební evaluaci |
| 414,234,216,270,72 | `Prstoklady_LKA_formalni_jadro_rev7_HUMAN_20261124.pdf` §1, tabulka RH EK100A-003 | první 4 katalog rev1047, poslední rev1289, ne izolovaný experiment |
| 090 vs 072, C0–C3 | `Prstoklady_7_DRAFT_HUMAN_vs_LK_rev3_prumer_20261124.md`, EK100A-005 RH; `Prstoklady_DRAFT_vyhodnoceni_20261123.md` | DRAFT, HUMAN mimo graf A, diagnostické skóre s imputací; skutečné C hodnoty LK5A, nikoli HUMAN |
| skutečná aplikace a editace | dodaných 5 screenshotů `image(4/7/8/9/10).webp`, `prstoklady-pracovni-stav(1).json` | webový stav v době screenshotu; editace nepotvrzená; žádný nový test solveru |
| 071 HUMAN winner | domluvená fikce | vždy zřetelně označit |

**Význam matematických fragmentů pro implementátora:** P,Q jsou stavové pětice (jedna složka MIDI či ⊥ pro každý prst); zachovat prst drženého tónu. P⁻ vznikne odebráním explicitních předčasných konců E_k. R_i je Q_i, pokud Q_i≠⊥; jinak P⁻_i, pokud tato výška není v S(Q); jinak ⊥. Množinový zápis v B1 je ekvivalent při reprezentaci obsazenými kontakty. U={i:R_i≠⊥, Q_i=⊥} jsou indexy vypustitelných kontaktů, ne R. R′ je zvolená přípustná redukce R, lokální soutěž podle varianty, není zobrazená neredukovaná R. D* katalog sdílí HUMAN prioritu pro κ₅(P)=(κ(S(P)),ρ_P); κ obsahuje relativní horizontální vzdálenosti idealizovaných středů a posloupnost barvy kláves, ρ přiřazení prstů k relativním výškám; levá ruka zrcadlená m→124−m bez přečíslování prstů. Přenos priority je schválený doménový předpoklad, nikoli anatomický teorém. `u(m)=14q + A[r]`, `(q,r)=divmod(m−60,12)`, A=(0,1,2,3,4,6,7,8,9,10,11,12). Černé pitch classes {1,3,6,8,10}. 

LK5A globálně min_lex(md_p,a_p,idx); NL2 min_lex(T,a_p,R,J,idx). T je součet MIDI vzdáleností prstů obsazených v obou sousedních stavech, J počet těchto přesunů ≥5 půltónů, R počet bezprostředních opakovaných úhozů stejné výšky se změnou prstu (symbol R v této formuli je funkcionál, ne přechodová pětice). md_p penalizuje ztrátu kontaktů a melodické pořadí; a_p anatomické priority. idx deterministický tie-break, nikoli nové měřítko hudební kvality. DAG a přesné DP nezávisle pro každou ruku. Nevyžaduje se živý solver v detailu VIZITKY. C0 přesně `1562278738463968712795832913920000`, C1 `118011600`, C2 `12`, C3 `1` v `scores.json` (integer reprezentovaný stringem). C0–C2 jsou počty cest po postupných filtrech, nikoli počty stavů. 

## Akceptační scénáře pro cílovou implementaci
1. Vstup A0/B0 a průchod všemi 6 scénami na 390×844, 360×640, 1024×600, 1280×600 a velkém desktopu; žádné výchozí page scroll, kolize či layout shift, shodná velikost písma záhlaví A/B, návrat dostupný vždy. Obsah a kompozice podle V6. 
2. Všech 6 autentických partitur, zvětšení a zavření, nepoškozené noty; 2B partitura fit-to-width přednostně před zmenšitelným schématem, R na jednom řádku, bez duplicitní spodní šipky. 3B správná aktuální čísla a dva řádky komentáře. 4B přesně tři vertikální mezery, čtyři stavy cyklu a správné funkcionály. 5A bez motta. 
3. B4 414→234→216→270→072, HUMAN 090, názvy variant, komentáře a omezení; C0–C3 souhlasí s JSON. Válce se skutečně pohybují různými rychlostmi, reset a navigace zastaví animaci. 
4. 6B „Generátor vítězí!“ → skutečná editace ve schváleném ilustračním GIF 3,15 s → roll → „Člověk vítězí!“ → teprve A5x a schválený GIF levé ruky 4 s. Zřetelné označení fikce 071, nikoli skutečné skóre LH editace. Ověřit přehrání i restart, pauzu, reduced motion a opt-in zvuk, později nahrávku. 
5. Autentické promptové pozadí výrazně bohatší/hustší než pracovní výběr, ale intenzita jako V6; žádné citlivé údaje ani rušivé překrytí. 
6. Odkazy ověřené, žádný nový backend/externí tracking, klávesnice/touch, focus, reduced motion, dosažitelnost při zvětšení textu. Integrace do existující větve `feat/vizitka-layers-2-3`, PR #8, bez Codexu, build/CI/Preview a HUMAN akceptace; neprovádět merge ani produkční deployment. Zachovat líc/rub, ruletu, jukebox, OAuth, Blob, ostatní projekty. 

## Rozhodnutí, checkpoint a otevřené body
- Schváleno HUMAN: celá šestiscénová dramaturgie, přesné texty, A/B vazby, vizuál V6 po finální opravě 2B, autentické ukázky a oba GIFy, komická sekvence a fiktivní skóre, dodané aktuální katalogové počty, požadavek bohatšího pozadí, následná autentická hudba. Referenční návrh je zmrazen; nevracet se ke starším iteracím. Výslovná akceptace je pro návrh, ne pro finální webovou integraci.
- Povolená technická volnost: použít existující komponenty portfolia, responsive typografie a mezery, optimalizace médií bez ztráty čitelnosti, robustní timery/focus/reduced motion, ekvivalentní CSS/SVG animace a syntetické zvukové efekty. Neměnit schválené texty, pořadí, čísla, pointu, ani znovu zvětšit schéma na úkor partitury.
- **Blokery obsahové předávky: žádné.** HUMAN schválil rozšířený výběr promptů a publikační práva k dodaným materiálům, potvrdil dostupnost odkazů a ověření katalogových statistik. Hudební interpretace EK100/A je výslovně odložena jako dodatečné rozšíření; implementovat schválený tichý stav s původním popiskem, bez náhradní hudby. Nepublikovat originál Tom & Jerry MP4 ani celý soukromý archiv. Žádné nové měření kvality solveru či úspory času nebylo provedeno.
- Tento balík nahrazuje pracovní předávky a je jediným definitivním obsahovým kontraktem pro implementační vlákno. Následuje integrace, build/CI/Preview a HUMAN akceptace v projektu WWW – Drobek Portfolio.

## Historické ověření původní V6 (16. 12. 2026)
- `demo/index.html` je bajtově shodný s HUMAN schváleným `Prstoklady_B16_nahled_v6_opraveny.html`; všech 21 vložených mediálních assetů je bajtově shodných s odpovídajícími soubory v `assets/`. Výběr 16 promptů a historická skóre jsou vyextrahovány / ověřeny proti datům dema. Oba GIFy: ověřeno 5 snímků 450/450/450/900/900 ms, respektive 16 snímků po 250 ms. Aritmetika redukce 95,58 % ověřena. 
- Nový test Chromium (Playwright, načtení HTML do dokumentu; přímé `file://` prostředí prohlížeče v testovacím kontejneru blokuje): 18 zobrazení všech šesti scén na 390×844, 360×640 a 1280×600; navigace synchronní, žádný page scroll, žádné JS výjimky. Samostatně prošlo přepnutí sady partitur a modál/Escape, cyklus kritéria, cílové hodnoty skóre (ARIA), pořadí finále editace → přetáčení → Člověk vítězí! → A5x. `preview/` obsahuje snímky právě této verze, ne starší makety. Nebyla provedena produkční integrace, nový test solveru, kompletní audit přístupnosti, akustické ověření či kontrola všech layoutů při zvětšení písma. 
- **Konkrétní drobná odchylka dema od kontraktu:** shodná velikost textu záhlaví na 1280×600 (11 px / 11 px), ale nikoli na mobilu (390×844 A 7,50 px / B 11 px; 360×640 A 6,85 px / B 10 px). Ve finální implementaci sjednotit A/B a najít čitelné rozložení se zachováním jednořádkového názvu, mezer a ovládání; nezasahovat kvůli tomu do geometrie B16. Schválený referenční HTML nebyl při balení dodatečně změněn. Jde o implementační požadavek, nikoli novou dramaturgickou revizi.

## Kompletace promptového pozadí (16. 12. 2026)
- Zachováno všech 16 původních fragmentů. Doplněno 41 doslovných výřezů, každý ověřen jako podřetězec originálu i redakčního textu pracovního JSON. Soukromý archiv není součástí balíku. Vynechány provozní identifikátory, odkazy, vulgarity a citované AI reporty.
- Referenční V6 byla změněna pouze v datech a animaci pozadí A; ostatní obsah a média zachovány. Historické ověření bajtové shody a screenshotů výše se vztahuje k původní V6.
- Živé URL aplikace a YouTube se přes webový nástroj nepodařilo načíst; dostupnost NOT VERIFIED. Čas 235 s = 3:55, URL beze změny.
- Chromium: 18 stavů ve 3 viewports (360×640, 390×844, 1280×600), 28 bublin, synchronní navigace, bez page scrollu a JS výjimek; finále dosáhlo A5x/B5w; reduced motion zastaví animaci. Snímky preview aktualizovány. Přímý file:// blokuje testovací prostředí, test proběhl vložením HTML do dokumentu.
- Katalog `lk_dstar_knowledge(7).json` nalezen v Library, jeho bajtový obsah se nepodařilo materializovat kvůli oprávnění. Přepočet NOT RUN, schválená čísla beze změny.
- Konečný stav: HUMAN APPROVED. HUMAN následně výslovně potvrdil vizuál, publikační práva, dostupnost odkazů a ověření katalogových statistik a autorizoval implementaci bez hudební interpretace. Dřívější NOT RUN / NOT VERIFIED výše jsou historické výsledky technické kontroly AI, nikoli nově otevřené blokery.
