# Vooruit-test hooks, protocol

Vastgelegd op 23-11-2026, vóór de eerste meting.

**Vraag:** doen gewone @vinovonk-reels met een vraag of verhaal als opening het beter dan reels
die openen met een los getal of een productomschrijving, als je podcastfragmenten apart houdt?

**Wat meedoet:** de eerstvolgende 20 gewone reels op account 32003. Geen trial reels. Een reel
telt alleen als hij is gelabeld vóór zijn geplande publicatietijd.

**Labels:** `vraag`, `verhaal`, `verrassing`, `cta`, `getal`, `product`, op basis van de eerste
zin van de caption. Een label wordt niet meer gewijzigd.

| Groep | Labels |
|---|---|
| Hoog | `vraag`, `verhaal` |
| Laag | `getal`, `product` |
| Neutraal, telt niet in de vergelijking | `verrassing`, `cta` |

**Vastgelegd per reel:** schedule-id, geplande tijd, hook, label, podcast ja/nee (caption noemt
"aflevering" of "Sparks") en collab ja/nee.

**Uitkomst:** views bij de meting die het dichtst bij dag 7 ligt, tussen dag 5 en dag 21.

**Index:** views gedeeld door de mediaan van de eerdere gewone reels met dezelfde
podcaststatus. Dat waren er eerst 36, sinds de wijziging van 24-11 nog 23.

**Geslaagd als alle drie gelden, zodra 20 reels gemeten zijn:**
1. Hoog en laag hebben elk minstens 5 reels.
2. De mediane index van hoog is minstens 1,30 keer die van laag.
3. Een willekeurige verdeling over hoog en laag haalt dat verschil in hooguit 10% van de gevallen.

Te weinig reels in een groep betekent onbeslist. Geen van de stappen plant, wijzigt of publiceert
iets. Het script leest de lokale dumps en `performance.jsonl`, en schrijft alleen naar
`data/vooruit.jsonl`.

## Wijziging 24-11-2026, vóór de eerste meting

Artikelteasers en kaarten uit de video-pijplijn tellen niet mee, alleen zelf gefilmde reels. Een
reel geldt als teaser of kaart als het keyword in de caption, of het schedule-id, in
`_shared/pipeline/video-queue.jsonl` staat met type `articleTeaser` of `card`.

- **Reden:** alle zeven reels die op 24-11 gepland stonden waren teasers. Ze openen met
  "Reageer met …", zouden dus als `cta` nooit in de vergelijking komen, en hun opening is niet
  bij het filmen gekozen.
- **Baseline:** de 13 teasers vallen ook uit de 36 eerdere gewone reels, dus de index rekent
  met de overige 23.
- **Beperking:** de koppeling loopt via het keyword. Een keyword dat zowel voor een teaser als
  voor een gefilmde reel is gebruikt, wordt als teaser uitgesloten.
- De drie reels van 23-11 staan niet in de wachtrij en blijven meedoen.

## Wijziging 24-11-2026 (2), vóór de eerste meting

De baseline komt uit `data-herzien/` in plaats van `data/`. In `performance.jsonl` hingen 49
metingen aan de verkeerde post, omdat `pull-performance.mjs` op platform plus minuut koppelde
zonder naar het account of de soort media te kijken. Na het herstel zijn er 26 eerdere gefilmde
reels in plaats van 23. De mediaan is 496,5 views met een podcastvermelding (was 451) en 374
zonder (was 347).

## Wijziging 21-12-2026, tijdens de test

Lemo-animaties tellen niet mee bij nieuwe labels. De eerdere regel "alleen zelf gefilmde reels"
gold al, maar het script herkende ze niet. Herkenning: een topic dat met `lemo-` begint op
`ig-vinovonk` in `status.jsonl`, op hetzelfde tijdstip, plus schedule-id 8102447.

- **Status:** op dit moment waren 7 van de 11 gelabelde reels al gemeten. De regel kijkt alleen
  naar de herkomst van de video, niet naar de views.

## Wijziging 21-12-2026 (2), tijdens de test

Zes gelabelde reels zijn geschrapt omdat ze niet gefilmd zijn: 7585216, 7585217, 7585218 en
7593160 (portanimaties), 7887145 (Lemo-film 04) en 7241195 (gerenderde teaser). Het doel gaat van
20 naar 14 gemeten reels. De drie eisen voor "geslaagd" blijven gelijk.

- **Status:** 7 van de 11 toen gelabelde reels waren al gemeten, dus dit is geen vooraf vastgelegde
  regel. Gekozen op de herkomst van de video en de aantallen per groep, zonder de views per groep
  te bekijken.
- **Samenstelling:** 7 hoog, 5 laag, 2 neutraal. Valt er één lage reel weg, dan is de uitslag
  onbeslist.
- **Register:** de zes regels blijven in `data/vooruit.jsonl` staan; het script slaat ze over.

## Gebruik

```bash
node reel-data-test/vooruit.mjs scan
node reel-data-test/vooruit.mjs add <schedule-id> <label>
node reel-data-test/vooruit.mjs score
```
