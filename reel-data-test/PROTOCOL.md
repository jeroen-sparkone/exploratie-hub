# Blinde reel-test, protocol

Vastgelegd op 22-11-2026, vóór het bekijken van de testcijfers.

**Vraag:** kan Claude uit de openingstekst van een reel voorspellen welke reels het beter doen
dan je op basis van account en format alleen zou verwachten?

**Data:** Instagram-reels en trial reels uit `_shared/pipeline/performance.jsonl`, gekoppeld aan
de caption uit de Blotato-dump van 22-11-2026. Alleen lezen.

**Uitkomst:** views bij de meting die het dichtst bij dag 7 ligt, tussen dag 5 en dag 21. Reels
zonder zo'n meting vallen af.

**Uitgesloten vóór het bekijken van cijfers:** reel 6638250. Die staat in `performance.jsonl`
onder @vinovonk, maar is volgens Blotato van @jeroenvonk. De test gaat alleen over @vinovonk.

**Splitsing:** de nieuwste 20 reels zijn de testset, de rest is de leerset.

**Index:** views gedeeld door de mediaan van de leerset voor hetzelfde account en format. Bij
minder dan 3 leerreels in die combinatie telt de mediaan van het account.

**Werkwijze:**
1. Alle captions krijgen een hook-label zonder dat er cijfers bij staan.
2. Alleen de leerset wordt met cijfers bekeken.
3. Uit de testset, in willekeurige volgorde en zonder cijfers en datums, kiest Claude een top 5.
4. Die keuze wordt vastgelegd in `picks.json`. Pas daarna draait `score.mjs`.

**Geslaagd als:** de mediane index van de top 5 minstens 1,30 keer die van de andere 15 is.
Daarnaast rapporteert `score.mjs` hoe vaak een willekeurige top 5 even goed scoort, en de
vergelijking in ruwe views met een top 5 die alleen op account en format is gekozen.

Niet geslaagd betekent: stoppen. Geslaagd is met 20 testreels een indicatie, geen bewijs.
