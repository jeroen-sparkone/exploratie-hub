# Resultaat blinde reel-test, 22-11-2026

**Conclusie:** de test haalt de vooraf gekozen drempel, maar bewijst niet dat Claude goede hooks
herkent. Het verschil komt voor een groot deel door format en podcastfragmenten.

| Meting | Top 5 van Claude | Rest | Verschil | Kans bij willekeurige keuze |
|---|---|---|---|---|
| Vooraf gekozen toets: alle 20, index | 2,08 | 0,82 | 2,52x | 1,6% |
| Controle achteraf: alleen 13 gewone reels, views | 535 | 374 | 1,43x | 6,3% |

- Alle vijf de keuzes waren gewone reels. In de testperiode scoorden gewone reels een mediane
  index van 1,71 en trial reels 0,34, dus die keuze alleen levert al veel van de winst op.
- Vier van de vijf keuzes noemen een aflevering of Sparks in de caption. Zulke reels deden het
  in beide periodes beter: 369 tegen 195 views in de leerset, 542 tegen 347 in de testset.
- De controle binnen gewone reels is na het zien van de uitslag bedacht en telt dus als
  aanwijzing, niet als tweede bewijs.
- De test kijkt naar de eerste tekst van de caption. De gesproken hook en het beeld zijn niet
  beoordeeld. Volgers per reel ontbreken in de data.

**Datafout gevonden, niet aangepast:** reel 6638250 staat in `performance.jsonl` onder
@vinovonk, maar is volgens Blotato van @jeroenvonk.

**Volgende stap als dit doorgaat:** label de komende 20 gewone reels vóór publicatie, noteer of
het een podcastfragment is, en vergelijk pas na dag 7.

**Aanvulling 24-11-2026:** 13 van de 36 gewone reels in deze terugblik waren artikelteasers uit
de video-pijplijn. Daarvan droegen er 9 het label `getal` of `product`. Dat "getal en product
doen het slecht" kan dus ook "teasers doen het slecht" betekenen. Bij de zelf gefilmde reels
waren er 5 vraag- of verhaalhooks en 6 getal- of producthooks. De vooruit-test sluit teasers
daarom uit.

Opnieuw scoren: `node reel-data-test/score.mjs`
