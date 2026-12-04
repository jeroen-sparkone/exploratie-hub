# Lux Vitis 2023: animatie

Korte animatie bij de recensie [Lux Vitis 2023](https://vinovonk.com/artikelen/tenuta-luce-lux-vitis-2023/)
(live 18-12-2026). Formaat 9:16, 38 seconden, geen stem, met muziek. Concept van 04-12-2026, goedgekeurd door
Jeroen: de regel van Brunello en hoe deze wijn eromheen gaat.

Alle feiten komen uit het artikel: de blend (95% Cabernet Sauvignon, 5% Sangiovese), Toscana IGT, de wijngaarden
Campolungo (270 m, zand, Cabernet) en Caselli (430 m, galestro, Sangiovese), en de adviesprijs van 180 tot 200 euro. Het
verschil van 160 meter staat zo in het artikel.

## Scènes

| Tijd | Scène | Wat er gebeurt |
|---|---|---|
| 0–4,8 | Hook | "Deze wijn mag geen Brunello heten." Er gaat een streep door "Brunello" |
| 4,8–10,1 | De regel | Een poort met het bord "Brunello di Montalcino" en de plaat "100% Sangiovese". Drie Sangiovese-druiven lopen erdoor |
| 10,1–14,7 | Afgewezen | 20 druiven: 19 Cabernet en 1 Sangiovese, oftewel 95/5. De poort sluit en het stempel "Afgewezen" komt erop |
| 14,7–19,3 | Die ene | De andere druiven worden grijs. De ene Sangiovese springt, maar "telt niet, het moet alles zijn" |
| 19,3–24,1 | Andere deur | Het beeld schuift naar een tweede poort, "Toscana IGT". Die gaat open met licht erachter en de druiven lopen naar binnen |
| 24,1–29,1 | Twee wijngaarden | Twee heuvels, Campolungo (zand) en Caselli (galestro), met de stippellijn "+160 m" |
| 29,1–33,5 | Prijs | €180 telt op, dan "tot €200" en "Is hij dat waard?" |
| 33,5–38,1 | Eindkaart | Lux Vitis 2023, Tenuta Luce, Toscana IGT. IG: "Wil je mijn recensie lezen?", de chip "Reageer met LUXREGEL" en de DM-regel; web: "vinovonk.com". Onderaan staat "Fles ontvangen als persmonster" |

## Varianten

- `lux-vitis-ig.mp4` (`?cta=ig`): voor Instagram. Keyword LUXREGEL, eigen post-specifieke DM-automation. Niet LUXVITIS: dat is automation 45961 van de hoofdreel van 23-12.
- `lux-vitis-web.mp4` (`?cta=web`): voor in het artikel, of voor een kanaal zonder keyword-funnel.

## Bouwen

```bash
sh build.sh
```

De scènes duren zo lang als de leestijdcontrole (`readcheck`) vraagt. De optellende prijs en de borden tijdens de
camerabeweging zijn gemarkeerd als decor, omdat de controle elk tussengetal als tekst telt en geen beweging meerekent.

Stappen: events, muziek (`mix.py`), readcheck per variant, render op 24 fps, en een master op -14 LUFS.

Ingepland 04-12 als trial reel op @vinovonk: 28-12-2026 19:00 (Blotato 8017689), DM-automation LUXREGEL 46741 als concept. Details in `_shared/pipeline/queue/lux-vitis-2023-socials.md`. De hoofdreel staat op 23-12 om 21:00. Een
trial reel of een story telt niet mee voor de dagcap.
