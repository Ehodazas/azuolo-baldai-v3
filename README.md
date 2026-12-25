# Ąžuolo Baldai V3

Demonstracinė baldų dirbtuvės svetainė. Atskira nuo V1 ir V2, jų kodo nekeičia ir nenaudoja.
Statinis HTML, CSS ir JavaScript be bibliotekų. Puslapius sugeneruoja `build.mjs` į `docs/`.

## Kaip paleisti
```
npm install          # tik pirmą kartą (šiame kompiuteryje node_modules yra nuoroda į website-starter)
npm run dev          # sugeneruoja ir atidaro http://127.0.0.1:5173
npm run build        # tik sugeneruoja docs/
npm run images       # paruošia naujas nuotraukas iš src/photos/
```

## Ką kur keisti
| Kas | Kur |
|---|---|
| Kontaktai, baldų grupės, projektų pavyzdžiai, kainoraštis, tekstai apie medieną | `src/data.mjs` |
| Stalo konfigūratoriaus kaina | `src/client/stalas.js`, `PRICE` ir `WOOD` |
| Formos siuntimo adresas | `src/config.js` |
| Išvaizda | `src/styles.css` |
| Nuotraukos | `src/photos/*.jpg`, tada `npm run images` ir `npm run build` |

`docs/` failų ranka nekeiskite: kitas build juos perrašys.

## Kas yra demonstracinis
- **Kontaktai** (telefonas, el. paštas, adresas, darbo laikas) pavyzdiniai.
- **Kainos** perimtos iš V1 ir verslo nepatvirtintos. Svetainėje jos pažymėtos „Pavyzdinės kainos“.
- **Projektai** yra iliustraciniai pavyzdžiai, o ne atlikti darbai. Tai parašyta prie kiekvieno.
- **Užklausos forma nieko nesiunčia**, kol `src/config.js` tuščias. Ji tai pasako ir niekada nerodo sėkmės be serverio patvirtinimo.
- Privatumo politikoje geltonai pažymėtas vietas turi užpildyti įmonė.

## Formos prijungimas
1. Įkelkite `docs/` į PHP 7.4+ talpinimą.
2. Serverio aplinkos kintamuosiuose nustatykite `AB_MAIL_TO`, `AB_MAIL_FROM` ir `AB_ALLOWED_ORIGIN`. Į failus jų nerašykite.
3. `src/config.js`: `formEndpoint: 'api/uzklausa.php'`, tada `npm run build`.
4. Išsiųskite bandomąją užklausą sau. **`api/uzklausa.php` tikrame serveryje dar nebandyta.**

GitHub Pages PHP nevykdo, todėl ten forma lieka demonstracinė.

## Skelbimas
`src/data.mjs` lauke `SITE.url` įrašykite galutinį adresą. Tada atsiranda kanoninės nuorodos ir `sitemap.xml`, o `noindex` žyma dingsta. GitHub Pages: šaka `main`, aplankas `/docs`.

## Testai
```
npm run test:unit    # kainos ir vietų skaičiavimas
npx playwright test  # visos funkcijos, prieinamumas (axe), pločiai 320–1920 px
node scripts/lh.mjs http://127.0.0.1:4173/   # Lighthouse
```

## Licencijos
- Nuotraukos: Unsplash licencija. Failų numeriai `src/photos/SALTINIAI.txt`.
- Medienos pavyzdžiai: Achim Raschka, Wikimedia Commons, CC BY-SA 3.0, apkirpti. Autorius nurodytas puslapyje `mediena.html`, ir ten turi likti.
- Šriftas „Mona Sans“: SIL Open Font License 1.1, sumažintas iki lietuviškų rašmenų.

## Testų rezultatai (2026-12-25, šis kompiuteris, Chromium)
| Patikra | Rezultatas |
|---|---|
| `npm run gate:final` | PASS: 242 testai pavyko, 0 nepavyko, 36 praleisti (skirti kitam įrenginio tipui) |
| Skaičiavimų testai | 8 iš 8; kaina sutampa su V1 formule visose stačiakampėse kombinacijose |
| axe (WCAG 2.2 AA) | 0 pažeidimų 26 puslapiuose, kompiuteryje ir telefone |
| Pločiai 320, 375, 390, 768, 1024, 1440, 1920 px | Horizontalaus perpildymo nėra (10 puslapių; 320 px – visi 26) |
| Lighthouse telefone, pradžia | 98–100 / 100 / 100 / 100 (dvi eigos); LCP 1,7 s, CLS 0, TBT 30–150 ms |
| Lighthouse telefone, kiti 4 puslapiai | Našumas 99–100, prieinamumas 100, LCP 0,9–2,1 s |
| Reakcija į paspaudimą, 4× lėtesnis procesorius | 64–136 ms (laboratorinis INP pakaitalas) |

SEO 100 gautas laikinai nurodžius adresą. Dabartinis build'as tyčia turi `noindex`, todėl jo SEO balas ~66, kol nenurodytas `SITE.url`.

**Netikrinta:** Safari ir Firefox, tikras telefonas, PHP siuntimas, ekrano skaitytuvas gyvai, naršyklės 200 % ir 400 % mastelis rankomis.
