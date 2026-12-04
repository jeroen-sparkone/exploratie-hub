# Waarom zakt de prijs van bulkwijn gemiddeld niet?

Stijl A, 1080x1920, 24 fps, 45 s (kaart de laatste 4 s), geen stem. NL en EN apart geschreven; IG-versie (NL) met keyword BULKPRIJS. -14 LUFS. Gedeelde engine `_engine/engine.js`, bouwen met `sh _engine/build-alles.sh film-b2-prijs-bulkwijn`.
Bron: alleen het artikel `prijs-van-bulkwijn-2026` (live 20-12-2026). Jeroen was niet op de beurs; de film zegt nergens "ik was er".

## Drie structuren
1. **Grafiek eerst:** de vlakke prijsband als opening. Sterk beeld, maar de vraag (waarom?) komt te laat.
2. **Land voor land:** Spanje, Nieuw-Zeeland, Australië als drie korte scènes. Concreet, maar het gemiddelde zelf verdwijnt.
3. **Paradox, bewijs, uitsplitsing, lezing, gevolg:** minder drinken, toch geen prijsval; dan de cijfers, de landen, Jeroens lezing, het rooien en wat het in de winkel betekent.
**Keuze: 3.** De openingsvraag is de paradox (confrontatie, les I4), het antwoord begint in de ondertitel van beeld 1, en het slot raakt de kijker zelf (prijs, les I7).

## Beat sheet
| # | Tijd | Beeld | NL | EN |
|---|---|---|---|---|
| 1 | 0-4,5 | Tank, vlakke pijl "gemiddeld" | De wereld drinkt minder. Waarom zakt bulkwijn dan niet? / Gemiddeld niet. Per land ligt het heel anders. | The world drinks less. So why isn't bulk wine getting cheaper? / Not on average, anyway. Country by country, it's another story. |
| 2 | 4,5-9 | Glas rood, "208 mln hl, 2025, wereldwijd" | In 2025 dronk de wereld 208 miljoen hectoliter wijn. Het minst sinds 1957. | In 2025 the world drank 208 million hectolitres of wine. The least since 1957. |
| 3 | 9-14 | Tank, "−11,6% volume", periode, bron | Er ging 11,6 procent minder bulkwijn de grens over. | Bulk wine shipped across borders fell 11.6%. |
| 4 | 14-22 | Grafiek op schaal: band €0,69-€0,79 (2017-2025), stip €0,80 (Q1 2026) | Toch lag de gemiddelde prijs steeds tussen €0,69 en €0,79. / Bron: het beursrapport van de organisator. Geen neutraal onderzoek. | Yet ... between €0.69 and €0.79 a litre. / Source: the organiser's report, not independent research. |
| 5 | 22-27,5 | Drie kaarten: Spanje omzet +0,9%, Nieuw-Zeeland prijs −24,6%, Australië prijs −11,3% | Onder dat gemiddelde lopen de landen uiteen. | Underneath that average, countries split. |
| 6 | 27,5-32,5 | "mijn lezing": vlakke lijn, pijl omlaag (prijzen per land), pijl omhoog (aandeel goedkope wijn krimpt) | Mijn lezing: een mengeffect. | My reading: a mix effect. |
| 7 | 32,5-37 | Wijnstok met rood kruis; Frankrijk €4.000 per ha (2024), Californië 47.229 acre | Intussen worden wijngaarden gerooid, vaak met overheidsgeld. | Meanwhile vineyards are being pulled out, often with public money. |
| 8 | 37-41 | Fles met leeg etiket; "accijns + btw wegen vaak zwaarder dan de wijn zelf" | In de Nederlandse supermarkt merk je weinig. | On Dutch shelves you'll barely notice. |
| 9 | 41-45 | Eindkaart; IG: "Reageer met BULKPRIJS, dan stuur ik je het artikel." | | |

Volledige ondertitels: `film.js` (`cues`).

## Geluid
Zelfde palet als de serie (`_engine/mix.py`): whoosh per scène, glockenspiel op de cijfers, chimes op de prijsstip en het rooien.

## Keuzes
- Het mengeffect staat als vraag in de kop ("Een mengeffect?") en als "mijn lezing" in beeld en ondertitel.
- Bronvermelding in beeld bij de beurscijfers (scène 3 en 4), plus de ondertitel over de organisator.
- Geen bedragen bij de supermarkt: het artikel geeft daar geen cijfers.
- Nederlandse cijfers (2,9 mln hl, 2% bulk) en Ciatti weggelaten om onder 45 s te blijven.
