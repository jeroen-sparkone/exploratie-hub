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

**Index:** views gedeeld door de mediaan van de 36 eerdere gewone reels met dezelfde
podcaststatus.

**Geslaagd als alle drie gelden, zodra 20 reels gemeten zijn:**
1. Hoog en laag hebben elk minstens 5 reels.
2. De mediane index van hoog is minstens 1,30 keer die van laag.
3. Een willekeurige verdeling over hoog en laag haalt dat verschil in hooguit 10% van de gevallen.

Te weinig reels in een groep betekent onbeslist. Geen van de stappen plant, wijzigt of publiceert
iets. Het script leest de lokale dumps en `performance.jsonl`, en schrijft alleen naar
`data/vooruit.jsonl`.

## Gebruik

```bash
node reel-data-test/vooruit.mjs scan
node reel-data-test/vooruit.mjs add <schedule-id> <label>
node reel-data-test/vooruit.mjs score
```
