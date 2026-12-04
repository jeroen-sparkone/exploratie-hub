# Serieplan: geïllustreerde wijnuitleg

Begonnen als fase 1 (alleen plan) op 30-11-2026. De stand van nu staat onderaan: "Stand 01-12-2026, avond".
Bronpaden zijn relatief aan `vinovonk-astro/src/content/`. Een bron betekent dat er een eigen stuk over bestaat;
de claims zijn nog niet tegen externe bronnen gecheckt. Dat gebeurt per film in `FACTS.md`.

## Stand 01-12-2026

Stijl A gekozen; Jeroen wil dat films doorgebouwd worden zonder akkoord per film. IG en Facebook staan sinds 01-12-2026 in de backlog (c4b9118); nog niets gepost. Films in exploratie zijn ongecommit.

| Film | Map | IG-keyword | Verwijst naar |
|---|---|---|---|
| 2 Wit van rode druiven | `pilot-wit-van-rood` | DRUIVENSCHIL | gids oranjewijn |
| 4 Champagne of prosecco | `film-04-champagne-prosecco` | FLESOFTANK | gids champagne tegen andere mousserende |
| 7 Welke sherry is zoet | `film-07-sherry` | SHERRYWIJZER | gids sherry voor beginners |
| 11 Open fles | `film-11-open-fles` | OPENFLES | artikel (geen gids) hoelang open wijn |
| 12 Alcoholvrij | `film-12-alcoholvrij` | ZONDERALCOHOL | gids alcoholvrije wijn |
| 23 Extra dry | `film-23-extra-dry` | EXTRADRY | gids dosage |
| 1 Waar komt de alcohol vandaan | `film-01-van-druif-tot-wijn` | VANDRUIF | **conceptgids** hoe wordt wijn gemaakt |
| 3 Droge mond (tannine) | `film-03-droge-mond` | DROGEMOND | **conceptgids** tannine in rode wijn |
| 5 Bubbels | `film-05-bubbels` | BUBBELWIJZER | gids pét-nat |
| 6 Sherry en flor | `film-06-flor` | WITTESLUIER | gids flor |
| 8 Bio en biodynamisch | `film-08-bio` | KOEHOORN | gids biodynamische wijn |
| 9 Snoei | `film-09-snoei` | WIJNSTOK | gids veel druiven aan de druivenplant |
| 10 Vaten | `film-10-vaten` | VATKEUZE | **conceptgids** hout, beton of staal |
| 13 Oranjewijn | `film-13-oranjewijn` | AMBERWIJN | gids oranjewijn (zelfde als film 2) |
| 14 Rosé | `film-14-rose` | ROSEWIJN | **conceptgids** hoe wordt rosé gemaakt |
| 15 Zoete wijn | `film-15-zoete-wijn` | ZOETEWIJN | **conceptgids** hoe wordt zoete wijn gemaakt |
| 16 Port | `film-16-port` | BRANDEWIJN | gids soorten port (live 04-12) |
| 17 Broodgeur | `film-17-broodgeur` | BROODGEUR | gids autolyse |
| 19 Kurk of schroefdop | `film-19-kurk` | SCHROEFDOP | **conceptgids** kurk of schroefdop |
| 20 Bewaren | `film-20-bewaren` | BEWAARWIJN | **conceptgids** waarom oude wijn anders smaakt |
| 21 Solera | `film-21-solera` | GEENJAARTAL | gids solera |

**Beter keyworddoel zodra het live staat** (concept op branch `gids-hoe-wordt-wijn-gemaakt`, `fd59637f`): film 8 naar `gangbare-biologische-biodynamische-wijn`,
film 9 naar `snoeien-wijnstok`, film 16 naar `hoe-wordt-port-gemaakt`. De cijfers van films 1, 10, 14, 15, 19 en 20 heb ik steekproefsgewijs naast die versie gelegd.
Film 11 houdt het artikel als doel: een aparte gids zou dat artikel beconcurreren (oordeel gidsensessie).

**Bewust niet gebouwd:** 18 (klei zit in film 10, tinaja liep breed in november) en 22 (bron dekt alleen Champagne en Jerez).
Films met een **conceptgids** pas inplannen als die live staat: de DM wijst anders naar een 404.

Keywords zijn alleen getoetst, niet aangemaakt. Nieuwe film: `_engine/engine.js` en `sh _engine/build-alles.sh <map>`.

## Wat jij kiest

1. **Stijl:** A, B of C (hieronder). Advies: A, met twee verbeteringen.
2. **Pilot:** advies "Kun je witte wijn maken van rode druiven?"
3. **Volgorde:** advies golf 1 hieronder, pas doorgaan na de meting van de pilot.

## Stijl

Beeld: [STIJLVERGELIJKING.png](STIJLVERGELIJKING.png). Bovenste rij: portstijlen, sherry-illustratie (twee keer),
aquarel-port. Onderste rij: Douro, sherry-driehoek 3D, kerstfles, kelder-MCP.

| | Film | Wat het is | Geschikt voor deze serie |
|---|---|---|---|
| **A** | `lemo-portstijlen` en `lemo-sherry-illustratie` | Crème papier, inkt, oker en sienna, labels in kaders, ronde doorsneden | **Ja, advies.** Proces is doorsnede plus pijl, en de code ligt er |
| **B** | `~/lemo-opuscar/films/ab-port-opus` | Aquarel, potloodlijn, handschrift | Kan. Warmer, minder precies voor processen. Dit is de film uit de A/B-test |
| **C** | `lemo-stijlkiezer/KIESBLAD.jpg` | Acht andere richtingen, alleen kort getest | Alleen als A en B niet passen; alles opnieuw bouwen |
| - | `lemo-douro`, `lemo-sherry-driehoek` | 3D-kaart | Nee, voor plaatsen |
| - | `lemo-kerstfles` | Tekstanimatie | Nee, er valt niets te tekenen |
| - | `lemo-kelder-mcp` | Isometrisch, met stem | Nee, AI-onderwerp |

Dat A "deze stijl" is, is een aanname. Portstijlen gebruikt dezelfde illustratiestijl als de sherryfilm.
De twee verbeteringen bij A, gezien op het storyboard van portstijlen: het onderste derde van het beeld is leeg
(deels terecht, daar ligt de IG-interface), en de glazen en bijschriften zijn klein. Voor deze serie: grotere tekening,
minder labels tegelijk.

## Wat de metingen zeggen

- Een vraag die een leek zelf stelt werkt beter dan een proces- of ingrediënttitel (V2, bevestigd voor de leekvraag).
  Een vraag alleen is niet genoeg: "Waarom" helpt niet vanzelf. Daarom geen titels "Hoe wordt X gemaakt".
- Mik op hooguit 45 s (V5, hypothese). De kijker blijft zo'n 10 s: het antwoord begint dus in beeld 1.
- Openen op een confrontatie doet het op IG beter dan een informatieve opening (I4). Een etiket als opening werkt niet (I5).
- Prijs en horeca trekken het meest (I7, één onderwerp).
- **Waarschuwing:** de enige meting van een geïllustreerde film die ik vond is de sherry-driehoek als trial reel (24-11,
  muziekversie): 109 views en 5,6 s na één dag, rond de mediaan (106 tot 135). Les I11 noemt een tekstreel
  zonder spreker ook zwak (I11). Er is geen bewijs dat deze stijl bereik brengt. De portfilms staan ingepland op 6, 11 en
  16-12, dus eerst die meten is verstandig. Deze serie is vooral uitleg en bewaarmateriaal, en beeld voor de gidsen.
- NL doet het op YouTube vaak beter dan EN (V9, hypothese) en een EN-kopie haalt weinig (V4). EN dus voor de site.

## De serie

Formaat is overal 9:16, zonder stem, muziek, -14 LUFS. Web: NL en EN apart geschreven. IG: NL met keyword-eindslide.
"Hergebruik" noemt bestaande code (port = `lemo-portstijlen/film.js`, sherry = `lemo-sherry-illustratie/film.js`).
P1 = eerste golf, P2 = daarna, P3 = later of alleen met bron.

### Jouw lijst

| # | Onderwerp | Kijkersvraag (werktitel) | Bron | Lengte | Formaat | Hergebruik | Prio |
|---|---|---|---|---|---|---|---|
| 1 | Hoe wordt wijn gemaakt (basis) | Waar komt de alcohol in wijn vandaan? | **Geen bron** (wel losse zinnen in lexicon `prise-de-mousse`, `fortificatie`) | 40 s | IG, Short, web | glas, vat, inset (port) | P2, na een gids |
| 2 | Witte en rode wijn | Kun je witte wijn maken van rode druiven? | `gidsen/blanc-de-noirs-champagne`, `lexicon/blanc-de-noirs`, `gidsen/what-is-orange-wine` (tabel "vier wijnkleuren"), `lexicon/skin-contact` | 40 s | IG, Short, web | glas, inset (port) | **P1, pilot** |
| 3 | Rode wijn apart | Waarom wordt je mond droog van rode wijn? (tannine) | **Geen bron** over rode vinificatie; alleen zijdelings in `gidsen/what-is-orange-wine`, `artikelen/how-to-decant-wine` | 35 s | IG, Short | glas (port) | P3 |
| 4 | Champagne | Waarom is champagne duurder dan prosecco? (bubbel in fles of tank) | `gidsen/methode-champenoise-stap-voor-stap`, `gidsen/champagne-vs-andere-mousserende`, `gidsen/waarom-champagne-duur-is` | 45 s | IG, Short, web | fles (port) | **P1** |
| 5 | Soorten mousserende wijn | Waar komen de bubbels in jouw fles vandaan? (fles, tank, eenmaal gisten) | `gidsen/champagne-vs-andere-mousserende`, `lexicon/charmat-methode`, `lexicon/methode-ancestrale`, `gidsen/cremant-vs-champagne` | 45 s | IG, Short, web | fles plus tank uit 4 | P2 |
| 6 | Sherry | Waarom rijpt sherry onder een laag gist? | `gidsen/wat-is-sherry`, `gidsen/flor-gist-sherry`, `gidsen/waarom-is-sherry-gefortificeerd` | 45 s | web, Short | vat met flor (sherry) | P2 |
| 7 | Stijlen sherry | Welke sherry is zoet en welke kurkdroog? | `gidsen/biologische-vs-oxidatieve-rijping-sherry`, `gidsen/cream-pale-cream-medium-sherry`, `gidsen/sherry-voor-beginners` | 45 s | IG, Short, web | vier glazen (port), vat met flor (sherry) | **P1** |
| 8 | Groeimethodes | Wat mag een bioboer niet en een gewone boer wel? | `lexicon/bio-vs-biodynamisch`, `gidsen/what-is-biodynamic-wine`, `gidsen/wat-is-regeneratieve-wijnbouw`, `gidsen/natuurwijn` | 45 s | web, IG | bodemdoorsnede (sherry), nieuwe wijnstok | P2 |
| 9 | Geleiding en snoei | Waarom snoeit een wijnboer zijn stokken? | Deels: `gidsen/veel-druiven-aan-de-druivenplant` (snoei en opbrengst; geleidingsvormen staan er niet in) | 35 s | IG, Short | wijnstok uit 8 | P2 |
| 10 | Verschillende vaten | Proef je het vat in je wijn? | `lexicon/foudre`, `lexicon/bota`, `lexicon/vinification-integrale`, `gidsen/wat-is-een-tinaja`. Beton en barrique: **geen eigen stuk** | 45 s | IG, web | vat (port), nieuwe vatenrij | P2 |

### Mijn aanvullingen

| # | Onderwerp | Kijkersvraag (werktitel) | Bron | Lengte | Formaat | Hergebruik | Prio |
|---|---|---|---|---|---|---|---|
| 11 | Open fles | Hoelang blijft een open fles wijn goed? | `artikelen/how-long-does-wine-last` | 30 s | IG, Short, web | balkengrafiek (port) vrijwel compleet | **P1** |
| 12 | Alcoholvrije wijn | Waar blijft de alcohol in alcoholvrije wijn? | `gidsen/what-is-alcohol-free-wine`, `lexicon/dealcoholisering`, `lexicon/spinning-cone-techniek`, `lexicon/omgekeerde-osmose` | 40 s | IG, Short, web | glas, inset (port) | P1, januari |
| 13 | Orange wine | Waarom is witte wijn soms oranje? | `gidsen/what-is-orange-wine`, `lexicon/orange-wine` | 35 s | IG, Short, web | alles uit 2 | P2, deels al in 2 |
| 14 | Rosé | Is rosé een mengsel van rood en wit? | Alleen champagne: `gidsen/rose-champagne-saignee-vs-assemblage`. Stille rosé: **geen bron** | 35 s | IG, Short | alles uit 2 | P2, na extra bron, tegen de zomer |
| 15 | Zoete wijn | Waarom is zoete wijn zoet? | Deels: `lexicon/asoleo`, `lexicon/fortificatie`, `gidsen/pedro-ximenez-sherry-stijl`. Botrytis en ijswijn: **geen bron** | 40 s | IG, web | glas, vat (port) | P3 |
| 16 | Port maken | Waarom is port zoet en sterk? | Stijlen: `gidsen/soorten-port` (gaat live 04-12). Maakproces: alleen `lexicon/mutage`, `lexicon/fortificatie` | 35 s | IG, web | port vrijwel geheel | P3, december staat vol port |
| 17 | Rijping op gist | Waarom ruikt champagne naar brood? | `gidsen/autolyse-champagne-lees-rijping`, `artikelen/gistrijping-champagne-blindproef-girardin` | 35 s | Short, web | fles en inset uit 4 | P2 |
| 18 | Amfora, qvevri, tinaja | Waarom rijpt wijn weer in kleikruiken? | `gidsen/wat-is-een-tinaja`, `artikelen/cirelli-amfora-wijnen-abruzzo` (07-12), `artikelen/shalauri-qvevri-reserve` | 35 s | web | vatenrij uit 10 | P3, tinaja liep al breed in november |
| 19 | Kurk of schroefdop | Is wijn met een schroefdop minder goed? | **Geen bron** op de site. Wel studie en VRT in `queue/vinovonk-kurk-vier-fases-carousel.md` | 35 s | IG, Short | fles (port) | P2, na een artikel: sterke leekvraag |
| 20 | Oude wijn | Wordt elke wijn beter als je hem bewaart? | Deels: `artikelen/how-to-store-wine-at-home`. Chemie van rijping: **geen bron** | 35 s | IG, Short | balkengrafiek (port) | P3 |
| 21 | Solera | Hoe kan sherry geen jaartal hebben? | `gidsen/solera-en-criadera-systeem` | 40 s | web | vaten (sherry) | P3, liep al vaak |
| 22 | Terroir en bodem | Proef je de grond in je glas? | Deels: `gidsen/champagne-regio-terroir`, `gidsen/sherry-driehoek-albariza` | 40 s | web | bodemdoorsnede (sherry) | P3 |
| 23 | Dosage | Waarom is extra dry niet de droogste champagne? | `gidsen/dosage-en-liqueur-d-expedition`, `gidsen/champagne-stijlen-brut-tot-rose` | 30 s | IG, Short, web | balkengrafiek (port) | P2, goede leekvraag |

## Overslaan

| Onderwerp | Waarom | Bron |
|---|---|---|
| Malolactische gisting | Vakterm, geen leekvraag. Hooguit één beeld in 1 | Geen eigen stuk, alleen vermeldingen |
| Schilcontact en kleur als eigen film | Dat ís film 2 | zie 2 |
| Madeira | Geen eigen stuk, nauwelijks raakvlak met wat er ligt | **Geen bron** |
| Botrytis, ijswijn, passito los | Samen in 15, als er een bron komt | Geen eigen stuk (passito: `lexicon/asoleo`) |
| Wijnboer per seizoen | Mooi jaarproject, maar twaalf beelden en geen vraag | **Geen bron** |
| Tannine als les | Alleen via vraag 3 | **Geen eigen stuk** |

## Al gepost of gepland (niet dubbel doen)

Uit `_shared/pipeline/status.jsonl`, `queue` en `backlog`, stand 30-11:

- **Port:** soorten port 6 tot 11-12, Douro 11 tot 16-12, kerstfles 16-12, kerst-pairing 21 tot 23-12. Film 16 wacht dus.
- **Sherry:** sherry-driehoek 24 tot 26-11; solera liep meermaals. Filmbrief `sherry-drie-routes-palomino` (talking head,
  niet ingepland) overlapt deels met film 7.
- **Crémant:** carouselreeks zomer; filmbrief `cremant-champagne-blind` niet ingepland. Filmbrief
  `prosecco-voorbij-champagne` en `champagne-prijs-grond` raken film 4. Niet in dezelfde week.
- **Tinaja:** reel, story, carousel en kanalen rond 25-11. Cirelli-amfora 7 tot 10-12. Film 18 wacht.
- **Alcoholvrij:** droge bubbels 30-12 (IG) en 08-01 (LinkedIn), sparkling tea 14-12. Film 12 past erna.
- **Kurk:** carousel vier fases 24-09. **Regeneratief:** carousel gelopen.
- Voor oranjewijn als eigen onderwerp vond ik in `status.jsonl` niets.

## Volgorde

**Golf 1:** pilot (2), dan 4, 7, 11. Elk gebouwd op wat de vorige maakte. **Januari:** 12.
**Golf 2:** 5, 23, 13, 17, 10, 8, 9, en 1, 6, 14, 19 zodra de bron er is of klopt.
**Golf 3:** alleen als golf 1 boven de mediaan meet.
De basisfilm (1) is bewust niet de eerste: er is geen bronartikel, en "hoe wordt wijn gemaakt" is een procestitel.

## Te bouwen elementen

| Element | Films | Staat |
|---|---|---|
| Papier, labels, kop, regel, inset, eindslide | alle | bestaat (port) |
| Glas, vat, fles | alle | bestaat (port); glas vergroten |
| Balkengrafiek | 11, 20, 23 | bestaat (port), losmaken |
| Vat met flor, bodemdoorsnede | 6, 7, 8, 22 | bestaat (sherry) |
| **Druif in doorsnede** (schil, pulp, pit) | 1, 2, 3, 13, 14 | nieuw, pilot |
| **Pers** met sap dat wegloopt | 1, 2, 4, 14 | nieuw, pilot |
| **Gistvat** met schillen in of uit | 1, 2, 3, 13 | nieuw, pilot |
| **Bubbelsysteem, drukfles, tank** | 4, 5, 17 | nieuw, film 4 |
| **Wijnstok** (snoei, bodem, rij) | 8, 9, 22 | nieuw, film 9 |
| **Vatenrij** (barrique, foudre, beton, klei) | 10, 18 | nieuw, film 10 |

De helpers staan nu vast in `film.js` van elke film. Voor film 3 in de serie zou ik ze naar één gedeeld bestand halen
(`engine.js`), niet eerder: de pilot laat zien wat gedeeld moet zijn.

## Kosten

Gemeten (`reference_lemo_opus_vs_sonnet`, Opus): zo'n 80 tot 90k outputtokens en 10 tot 15 mln cache-reads per film van
ongeveer 40 s, inclusief twee renders en ongeveer 25 minuten. Dat is één meting. Aannames daaronder:

- **Pilot:** 1 tot 1,5 keer dat bedrag, door drie nieuwe elementen en het storyboard: grofweg 80 tot 130k output.
- **Vervolgfilms:** naar verwachting iets goedkoper (elementen bestaan), niet gemeten. Reken 60 tot 90k per stuk.
- **Golf 1 (4 films):** circa 300 tot 400k output. Geen varianten, één render-ronde plus correctie.
- EN is dezelfde film met andere tekst: weinig extra modeltokens, wel een extra render.

## Pilot (aanbevolen): film 2

**"Kun je witte wijn maken van rode druiven?"** 40 s, NL en EN, IG-versie.

1. Beeld 1 (0 tot 4 s): blauwe druif naast een glas witte wijn. Vraag staat er, geen logo-intro.
2. Antwoord: ja, want het sap is bijna kleurloos. De kleur zit in de schil (druif in doorsnede).
3. Wit: persen, schil weg. Rood: schillen mee in het gistvat, soms weken.
4. Rosé en oranje als twee tussenstappen: hoe lang blijft de schil erbij. Voor stille rosé eerst een bron zoeken.
5. Slot: vier glazen, één knop: "Hoe lang zit de schil erbij?"

Waarom deze: een vraag met een verrassend antwoord, wit en rood uit je lijst in één film, en drie elementen die de rest
van de serie gebruikt. Bronnen liggen er, met het gat bij rosé en het gisten zelf. Zwakker: geen prijs of horeca, en het
blijft informatief, dus verwacht geen uitschieter (I4). **Alternatief met de laagste kosten:** film 11, met een bestaande
balkengrafiek, maar die bewijst de serie niet.

Na jouw keuze: `FACTS.md` met per claim een bron, `TREATMENT.md`, storyboard, jouw akkoord, dan pas renderen.

## Gevraagde gidsdatums (01-12-2026)

Doorgegeven aan de gidsensessie, nog niet gemerged. Plan een IG-film pas na de datum, met `check-url-live` op 200.

| Film | Gids | Datum |
|---|---|---|
| 1 | hoe-wordt-wijn-gemaakt | 16-12-2026 |
| 3 | tannine-in-rode-wijn | 22-12-2026 |
| 19 | kurk-of-schroefdop | 28-12-2026 |
| 14 | hoe-wordt-rose-gemaakt | 04-01-2027 |
| 20 | waarom-oude-wijn-anders-smaakt | 11-01-2027 |
| 15 | hoe-wordt-zoete-wijn-gemaakt | 18-01-2027 |
| 10 | hout-beton-of-staal | 25-01-2027 |

Film 9, 16 en 8 houden hun eigen gids; de nieuwe gidsen snoei, port en bio staan op 22-03, 29-03 en 05-04-2027.

## Ingepland op 01-12-2026 (backlog, nog niet in Blotato)

De dispatcher (07:12) zet posts 14 dagen vooruit in Blotato. Automations staan uit zonder postId; `funnel-selfheal` zet ze aan na publicatie. Teksten: `socials/posts.py`. Facebook draagt de NL-versie met link.

| Film | IG | FB | Keyword | Automation | Gids |
|---|---|---|---|---|---|
| 04 | 2026-12-10 9:00 | 2026-12-12 18:00 | FLESOFTANK | 44116 | live |
| 01 | 2026-12-18 17:00 | 2026-12-18 18:00 | VANDRUIF | 44117 | 2026-12-16 |
| 03 | 2026-12-23 17:00 | 2026-12-23 18:00 | DROGEMOND | 44118 | 2026-12-22 |
| 23 | 2026-12-24 17:00 | 2026-12-24 18:00 | EXTRADRY | 44119 | live |
| 11 | 2026-12-26 17:00 | 2026-12-26 18:00 | OPENFLES | 44120 | live |
| 19 | 2026-12-28 17:00 | 2026-12-28 18:00 | SCHROEFDOP | 44121 | 2026-12-28 |
| 17 | 2026-12-29 17:00 | 2026-12-29 18:00 | BROODGEUR | 44122 | live |
| 05 | 2026-12-31 9:00 | 2026-12-31 18:00 | BUBBELWIJZER | 44123 | live |
| 12 | 2027-01-02 17:00 | 2027-01-02 18:00 | ZONDERALCOHOL | 44124 | live |
| 14 | 2027-01-04 17:00 | 2027-01-04 18:00 | ROSEWIJN, ROSÉWIJN | 44125 | 2027-01-04 |
| 02 | 2027-01-07 17:00 | 2027-01-07 18:00 | DRUIVENSCHIL | 44126 | live |
| 20 | 2027-01-11 17:00 | 2027-01-11 18:00 | BEWAARWIJN | 44127 | 2027-01-11 |
| 06 | 2027-01-13 17:00 | 2027-01-13 18:00 | WITTESLUIER | 44128 | live |
| 08 | 2027-01-15 17:00 | 2027-01-15 18:00 | KOEHOORN | 44129 | live |
| 15 | 2027-01-18 17:00 | 2027-01-18 18:00 | ZOETEWIJN | 44130 | 2027-01-18 |
| 07 | 2027-01-20 17:00 | 2027-01-20 18:00 | SHERRYWIJZER | 44131 | live |
| 09 | 2027-01-22 17:00 | 2027-01-22 18:00 | WIJNSTOK | 44132 | live |
| 10 | 2027-01-25 17:00 | 2027-01-25 18:00 | VATKEUZE | 44133 | 2027-01-25 |
| 13 | 2027-01-27 17:00 | 2027-01-27 18:00 | AMBERWIJN | 44134 | live |
| 16 | 2027-01-29 17:00 | 2027-01-29 18:00 | BRANDEWIJN | 44135 | live |
| 21 | 2027-02-01 17:00 | 2027-02-01 18:00 | GEENJAARTAL | 44136 | live |

Film 1, 3, 10, 14, 15, 19, 20: url moet 200 geven voor de datum, anders het backlogitem (IG en FB) weghalen.

Sinds 01-12-2026 staat per gids een eenmalige taak `gids-live-check-*` klaar, 09:15 op de publicatiedag; die mailt alleen bij rood en haalt zelf niets weg. Film 16 wacht op `soorten-port` (04-12, taak `port-gids-live-check-2026-12-03`); "live" in de tabel klopt daar pas vanaf dan.

## Stand 01-12-2026, avond

- **Film 8 v2:** "Spuiten: korte lijst, alleen wat de EU toestaat" (EN: "Sprays: a short list", "No mineral nitrogen fertiliser"). Oude versie in `film-08-bio/out/oud-v1`. R2: `film-08-bio-v2-{nl,en,ig}.mp4`; de oude R2-bestanden staan er nog.
- **Film 18 (klei)** gaat over het woord amfora op het etiket (geen overlap met film 10), **film 22 (witte grond)** is de smalle versie: water en licht, zonder kalkpercentages. Automations 44733 (KLEIKRUIK) en 44734 (WITTEGROND), uit, zonder postId. Daarmee zijn alle 23 films gebouwd.
- **Kanalen** (PR 269 vinovonk-shared, gemerged als cbcfeb2): TikTok NL 23, YouTube NL 23, Threads EN 23, Bluesky EN 7, IG en FB voor 18 en 22. Draaiboek: `socials/kanalen.py` en `socials/plan2.py` (niet opnieuw met `--apply` draaien).
- **Ligt bij Jeroen:** LinkedIn company page, YouTube EN, IG EN, trial reels, luisteren naar film 4, 1 en 3.
- **Trial reels:** Blotato kent `trial`, maar `backlog-fill.mjs` kent geen trial-vrijstelling en zou ze als gewone feedreel toetsen.
- **Geluid:** 69 bestanden gemeten (`socials/geluid.json`): -14,0 tot -13,9 LUFS, piek -1,6 dBFS, geen stilte van 0,7 s of langer. Geen luisteroordeel.
- **Bouwen:** de Playwright-cache was leeg; gebruik `PLAYWRIGHT_CHROME=~/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-152.0.7977.30/chrome-headless-shell-mac-arm64/chrome-headless-shell`.

## Testfilm T1 (buiten de 23), 01-12-2026

- Map `film-t1-wijnkaart`: NL, EN en IG. Onderwerp: de op een na goedkoopste wijn op de kaart. Bron: de Meza & Pathania 2021, zie `FACTS.md` (waar de studie van de gids afwijkt, is de studie gevolgd).
- Niet ingepland, geen automation, niet op R2. Keywordvoorstel TWEEDEFLES, caption in `socials-ig.txt`, DM en datum in `DM-CONCEPT.md`.
- Eerst besluiten: gids `wijn-bestellen-restaurant` (en `goede-wijn-kiezen`) rechtzetten.

## Film N1, uitgebreid: proeven en de proefkalender (01-12-2026)

- Map `film-n1-proeven`: NL, EN en IG, 88 s (engine kent nu `dur`; kaart laatste 4 s; oude engine in `_engine/engine-voor-lang.js.bak`). Vraag van Jeroen: uitgebreide versie over proeven met de biodynamische kalender. Dit is N1 uit LEERLIJN-STAP-1, plus de kalender.
- Keyword PROEVENLEREN, goedgekeurd; inplanning staat hieronder.
- 88 s past bij YouTube, site of cursuspagina; voor IG is de les maximaal 45 s.

- **N1 ingepland (01-12):** backlog 08-02-2027 17:00 IG, branch film-n1-backlog in _shared (PR, nog niet gemerged). Automation 44915 PROEVENLEREN, uit, zonder postId. R2: film-n1-proeven-ig.mp4. Alleen IG.

- **T1 ingepland (02-12):** IG 23-12 17:00, branch film-t1-backlog (PR). Automation 45326 TWEEDEFLES, uit. Film 3 naar 27/28-12.

## Bulkwijn-films B1 en B2 (04-12-2026)

Twee losse films bij de artikelen over de World Bulk Wine Exhibition, buiten de leerlijn. Feiten alleen uit de artikelen (FACTS.md per map). Media op R2 onder `reels/lemo-wijnserie/film-b1-bulkwijn-*` en `film-b2-prijs-bulkwijn-*`. Socials: `socials/bulk.py` (backlog, 14 posts) en `socials/auto-bulk.mjs` (automations, uit zonder postId).

| Film | Artikel live | IG | Keyword | Automation |
|---|---|---|---|---|
| B1 wat is bulkwijn | 12-12 | 24-12 9:00 | BULKWIJN | 46671 |
| B2 prijs van bulkwijn | 20-12 | 27-12 9:00 | BULKPRIJS | 46673 |

Overige kanalen B1: TikTok 13-12, LinkedIn-pagina en YouTube en Threads 14-12, Bluesky en Facebook 15-12. B2: Facebook en TikTok 21-12, Threads 22-12, LinkedIn-pagina en Bluesky 23-12, YouTube 24-12.
