# DESIGN.md – Ąžuolo Baldai V3

> Vienintelis dizaino sprendimų šaltinis. V1 ir V2 kodas nekeistas.

## Project passport
- Type: product – parduodami pagal matmenis gaminami baldai.
- Site model: catalogue + service/leads – renkamasi, palyginama ir siunčiama užklausa; pirkimo internetu nėra.
- Design variance V 6/10 – asimetriška galerija ir pradžia, bet formos, kainos ir navigacija įprastos.
- Motion intensity M 5/10 – vienas ryškus momentas (stumdomas frontas), kitur tik grįžtamasis ryšys.
- Visual density D 4/10 – daug nuotraukų, tekstas trumpas; konfigūratorius ir kainos tankesni.

## Business
- Offer / area: stalai, virtuvės, spintos, lentynos, lovos pagal matmenis; Kaunas (pavyzdinis).
- Goal: užklausos. Pagrindinis CTA: „Pateikti užklausą“.
- Audience: namų savininkai 30–60 m., dažnai telefone; nerimauja dėl kainos, tikslumo ir to, ar baldas tilps.
- Content status: demo site (qa.config.json mode: demo).

## V1 ir V2 auditas

| Funkcija | V1 | V2 | V3 sprendimas |
|---|---|---|---|
| Struktūra | 1 ilgas puslapis + projektas, informacija | 1 ilgas puslapis | **Pakeista:** 26 puslapiai, trumpa pradžia |
| Pradžia | Tamsi nuotrauka su gradientu | Tekstas kairėje, nuotrauka dešinėje | **Perkurta:** stumdomas frontas |
| Stalo skaičiuoklė | Yra, 4 parametrai, supaprastintas brėžinys | Pašalinta (kainos nepatvirtintos) | **Grąžinta ir išplėsta:** 7 parametrai, brėžinys mastelyje, vietų skaičius; kaina pažymėta pavyzdine |
| Kainoraštis | Pateiktas kaip tikras | Tik kainos veiksniai | **Sujungta:** V1 eilutės su žyma „Pavyzdinės kainos“ + V2 veiksniai |
| Projektai | 8 „mūsų darbai“ su nuotraukomis iš interneto | Idėjų galerija | **Perkurta:** 9 „projektų pavyzdžiai“ su konstrukcija; aiškiai pasakyta, kad tai ne atlikti darbai |
| Medienos palyginimas | 2 tekstūros iš interjero nuotraukų | Rūšių kortelės, imituotas lako blizgesys | **Sujungta:** dvi didelės pusės greta; lako imitacija pašalinta |
| Masyvas / lukštas / MDF | Nepaaiškinta | Nepaaiškinta | **Nauja:** 5 plokščių pjūvių schemos |
| Krepšelis, mėgstami | Krepšelis su kainomis + mėgstami | Užklausos krepšelis + mėgstami | **Sujungta** į „Mano projektą“ |
| Paskyra | Langas be serverio | Pašalinta | Pašalinta |
| Paieška | Yra | Yra | Pašalinta: 5 grupės ir 9 pavyzdžiai telpa meniu ir filtre |
| Užklausa | 2 formos, telefonas privalomas | 1 forma su vizito laiku | **Supaprastinta:** privalomas vardas ir vienas kontaktas |
| Atsiliepimai, 4,9/5, „nuo 2009 m.“, garantija, partneriai | Išgalvoti | Pašalinti | Negrąžinta |
| Slapukų juosta, GSAP | Yra | Pašalinta | Nereikalinga |
| Telefone | Dvi fiksuotos juostos, ilgas puslapis | Ilgas gaminių sąrašas, fiksuota juosta | Viena antraštė; konfigūratoriuje prilipęs tik brėžinys su kaina |

## Research
- Depth: deep – konfigūratorius ir portfolio lygis.
- Method: svetainės atidarytos tikroje naršyklėje (1440 × 900 ir 390 × 844), fiksuotas pirmas ekranas, dvi slinkties padėtys, apskaičiuoti šriftai, perėjimų trukmės ir bibliotekos. 2026-12-23 – 25, lėtas ryšys. Formos nesiųstos. Awwwards apdovanojimai patikrinti awwwards.com puslapiuose 2026-12-23.
- Not verified: pirkimo pabaiga, garsas, judesio sklandumas (vertinta iš kadrų ir CSS reikšmių). Webloom tapatybė nepatvirtinta (webloom.lt neveikia). Evolvia ir Vizible – iš ankstesnio tyrimo (2026-12-15), iš naujo netikrinta. Lietuvos agentūrų baldų projektų paieška rezultatų nedavė.

### Konkurentai
| S# | Svetainė | Kas pastebėta (verified) | Išvada |
|---|---|---|---|
| S1 | https://woodaim.com | Fraunces 94 px, tamsus fonas, 10 meniu punktų, puslapis 17 115 px | Stiprus B2B pasakojimas, bet ilga; V3 pradžia trumpa |
| S2 | https://forma-objektas.lt | Viena medienos nuotrauka, 2 meniu punktai | Ramu, bet neaišku, ką užsakyti |
| S3 | https://taurubaldai.lt | Playfair 83 px, kursyvinė antra eilutė, kreminis fonas, 30 m. patirtis | Geriausias produkto kadras Lietuvoje; tipografija kartojasi rinkoje |
| S4 | https://wewood.lt | Parduotuvė su kainomis, 5 meniu punktai | Kainos matomos iškart – pirkėjui svarbu |
| S5 | https://azuoloerdve.lt | Cormorant 80 px, kursyvinė eilutė, kreminis fonas | Aiškus pasiūlymas antraštėje; tas pats stilius kaip S3 |
| S6 | https://ejfurniture.lt | Meniu: Skaičiuoklė (3D virtuvė, 6 žingsniai, atskiroje svetainėje), „Mano projektas“ – užsakymo peržiūra pagal numerį | Daugiausia funkcijų iš peržiūrėtų Lietuvos svetainių; mūsų „Mano projektas“ skiriasi – tai įsimintų dalykų sąrašas |
| S7 | https://oria.design | Pirmas ekranas – logotipas ant smėlio spalvos | Pirmas ekranas nieko nepasako |
| S8 | https://arstudio.lt | Playfair 84 px didžiosiomis; telefone puslapis 1090 px pločio | Telefone išlenda už ekrano – klaida, kurios vengiame |
| S9 | https://timberwood.lt | Playfair, skaičių blokas „100+ / 100 %“, tamsus fonas | Šabloninis skaičių blokas |
| S10 | https://interi.lt | Bodoni 173 px, virtuvės brėžinys slenkant | Brėžinys kaip pasakojimas – artimiausias mūsų idėjai |
| S11 | https://www.pickawood.com | „Open 3D configurator“ pirmame ekrane | Įrankis pradžioje veikia; daug reklaminių juostų |
| S12 | https://woodq.fr | Konfigūratorius: 6 žingsniai, planas, „6–8 žmonės“, kambario patikra, medienos pavyzdžių užsakymas | Stipriausias konfigūratorius; perimtas principas patikrinti, ar stalas telpa kambaryje |
| S13 | https://www.devolkitchens.co.uk | Nuotrauka per visą plotį, ramus meniu | Nuotraukos svarbiau už tekstą |
| S14 | https://plainenglishdesign.co.uk | Beveik vien nuotraukos | Prestižas per tylą, bet kaina ir eiga paslėpta |
| S15 | https://dutchstudio.co.uk | Stalas su minkšta šviesa, kolekcija su kainomis, klientų namai | Stalų nišos etalonas |
| S16 | https://wakawaka.world | Savas šriftas 560 px, 3 meniu punktai | Šriftas gali būti tapatybė |
| S17 | https://stolarstvimikel.cz | „3D konfigurátor“ antraštėje, Instrument Sans 92 px, tamsu | Konfigūratorius visada pasiekiamas |

### Awwwards įkvėpimo lentelė
@@AWWWARDS@@

- Competitor scores (evaluation.md, preliminarūs: be pirkimo pabaigos ir Lighthouse): WoodQ 36/52, EJ Furniture 33/52, Dutch Studio 34/52, Taurų baldai 30/52.
- Market does well: aiškus „pagal užsakymą“, geros gaminių nuotraukos, telefonas matomas.
- Everyone repeats: kreminis fonas + kontrastingas serifas + kursyvinė rudos spalvos eilutė (S3, S5, S10); tamsi nuotrauka su gradientu (S1, S6, S17); skaičių blokai.
- Buyer's questions (assumption, iš konkurentų DUK ir formų): kiek kainuos, ar tilps, kiek žmonių susės, kuo skiriasi masyvas nuo plokštės, ką paruošti matavimui.
- Technology decision: statinis HTML iš mažo Node generatoriaus; CSS, WAAPI ir View Transitions vietoj GSAP – JS be bibliotekų. PHP forma perimta iš V2. 0 € išlaidų.
- The one difference: kiekvienas pavyzdys paaiškina, kaip baldas gaminamas, o stalas braižomas tikru masteliu su vietų skaičiumi. Užsienyje panašų stalo įrankį turi WoodQ (S12); iš 10 peržiūrėtų Lietuvos svetainių tokio neradome (tikrinta pradžia ir meniu).

### Research → decisions
| Finding (S#; verified / assumption) | Applied to | Decision in this design |
|---|---|---|
| A1 House of Corto nuotraukas atidengia vienspalvėmis plokštėmis (verified) | composition | Plokštė tampa tikru stumdomu frontu: ji neša antraštę ir CTA, o nuslinkusi atidengia kitą baldų grupę |
| S3, S5, S10 kreminis fonas ir ruda (verified) | colour | Šaltas šviesiai pilkas fonas ir vienas sodrus bordo „fronto“ tonas; šilumą suteikia tik mediena nuotraukose |
| S3, S5, S6, S9 kontrastingas serifas; S16 šriftas kaip tapatybė (verified) | type | Vienas platus groteskas Mona Sans (plotis 118 %): žemas ir platus kaip stalviršis |
| S11, S12, S17 konfigūratorius iškart pasiekiamas; S6 „Mano projektas“ (verified) | functions | Konfigūratorius pagrindiniame meniu, stalo ilgio įrankis pradžioje, vienas „Mano projektas“ viskam |
| A2 Santal, A3 PDA ir A4 Floema lėtame tinkle kelias sekundes rodo tuščią ekraną (verified) | motion | Pirmas ekranas matomas be JavaScript, jokio užkrovimo ekrano; juda tik tai, ką paspaudžia lankytojas |

## Trys kryptys
| | A. Stumdomas frontas | B. Brėžinys 1:20 | C. Lenta |
|---|---|---|---|
| Idėja | Svetainė veikia kaip spinta: vienspalvis frontas slenka ir atidengia baldus | Viskas prasideda nuo dirbtuvės brėžinio, matmenų linijos virsta navigacija | Pilno pločio medienos juostos, kiekviena atsiveria į projektą |
| Principai iš | House of Corto, Mara, Waka Waka | Interi, WoodQ, Noho | Woodwrights, Dutch Studio, Case |
| Estetika | 9 | 7 | 8 |
| Originalumas | 9 | 8 | 6 |
| Funkcionalumas | 8 | 9 | 6 |
| Komercinė vertė | 9 | 7 | 7 |
| Telefone | 8 | 6 | 7 |
| **Suma (iš 50)** | **43** | 37 | 34 |

Balai yra mano vertinimas, ne matavimas. **Pasirinkta A**, o iš B paimta stipriausia dalis: brėžinys mastelyje konfigūratoriuje. C atmesta, nes ištempta medienos tekstūra greitai virsta dekoracija, o medieną geriau rodo tikri baldai.

## Business functionality
| Feature | Behaviour | Data / integration | Test tag |
|---|---|---|---|
| Navigacija | 6 punktai, telefone langas iš dešinės, Escape grąžina fokusą | – | @navigation |
| Pradžios frontas | 5 baldų grupės, greiti paspaudimai saugūs | src/data.mjs | @hero |
| Filtrai | Grupė įrašoma į adresą, skaičius pranešamas | – | @filters |
| Galerija | Didinimas, rodyklės, braukimas; perėjimas iš galerijos į projektą | – | @gallery |
| Medienos palyginimas | 2 pusės, 4 rūšys, 2 apdailos, į konfigūratorių | – | @wood |
| Stalo konfigūratorius | 7 parametrai, kaina, dalys, brėžinys, vietos, kambario patikra, nuoroda su konfigūracija | V1 formulė, nepatvirtinta | @calculator + unit |
| Mano projektas | 4 rūšių elementai, atšaukimas, išlieka tarp apsilankymų | localStorage `ab3-projektas` | @favourites |
| Užklausa | Kontekstas iš nuorodos ir „Mano projekto“, failai, klaidos, demonstracinė būsena | PHP (nebandyta) | @contact-form |

## Brand
- 3 žodžiai: tikslus, ramus, dalykiškas.
- Balsas: ekspertinis-ramus; „jūs“; sakiniai 8–16 žodžių. Niekada: savęs girimas, garantijos, metai, klientų skaičiai.
- Fact sheet: patvirtintų faktų nėra. Kontaktai, kainos ir vieta – pavyzdiniai.

## Concept
- Concept in one sentence: svetainė veikia kaip gerai pagaminta spinta – lygus frontas nuslenka ir parodo, kas viduje.
- Differentiator vs registry: vengta tamsios nuotraukos su gradientu, Manrope, kreminio popieriaus su ruda, šešių kortelių, numeruotų žymų. Sutapimas: penki proceso žingsniai numeruoti, nes tai tikra seka.
- Hero: frontas 50 % pločio su H1, viena pastraipa ir CTA; šalia – baldas. Apačioje bėgelis su baldų grupėmis.
- Structure: 12 stulpelių, kiekviena pradžios skiltis kitokia: perstumta galerija, įrankis, spalvota juosta su schemomis, seka su nuotrauka.
- Signature element: stumdomas frontas atsako į „ką jūs gaminate?“ (@hero), o stalo brėžinys – į „ar tilps ir kiek žmonių susės?“ (@calculator).

## Tokens
| Token | Value | Note |
|---|---|---|
| --ground / --ground-2 / --paper | #e9eae6 / #dadcd6 / #f5f5f2 | gruntas, poraštė, laukai |
| --front / --front-2 / --on-front | #4a1d24 / #371419 / #f1ece6 | baldinio linoleumo bordo; tekstas ant jo 12:1 |
| --ink / --muted | #1f1a1a / #57514f | muted ant ground 6,4:1 |
| Font | Mona Sans (OFL), svoris 400–600, plotis 100–118 % | 46 KB, lietuviškos raidės patikrintos |
| --t0…--t5 | 15 px … clamp(34–66 px) | šeši dydžiai |
| --s1…--s6, --r | 8 … 144 px, 4 px | vienas kampas visiems |

## Art direction
- Nuotraukos: šviesios patalpos, dienos šviesa, matoma mediena ir sujungimai; vienas objektas kadre. 22 Unsplash nuotraukos, dvi baldų serijos po 3 kadrus, viena virtuvė iš 2 pusių.
- Tikriems darbams vietą užima tos pačios proporcijos: 4:5 stovinti ir 3:2 gulsčia.
- Breakpoints: 390 pagrindas, 700, 900, 1180.

## Motion plan (personality: tikslus, sunkus kaip gera furnitūra; leading lens: Jakub, formose ir konfigūratoriuje – Emil)
| Animation | Interaction thesis | Trigger | Tool | Reduced-motion fallback |
|---|---|---|---|---|
| Stumdomas frontas | Plokštė 0,72 s nuslenka per pusę ekrano ir atidengia baldą, kad lankytojas pajustų, kaip veikia spinta | Paspaudimas ant grupės | CSS transform | Pasikeičia iškart |
| Telefone: nuotraukos užslinkimas | Nauja nuotrauka 0,46 s atsidengia iš šono, antraštė nejuda | Paspaudimas | WAAPI clip-path | Iškart |
| Stalo forma | Kampai ir ilgis 0,26 s keičiasi iki naujo matmens; kaina keičiasi iškart | Pasirinkimas | rAF | Iškart |
| Mediena | Naujas pavyzdys 0,5 s užslenka ant seno | Pasirinkimas | CSS clip-path | Iškart |
| Įsiminimas | Ikonos durelė 0,32 s nuslenka | Paspaudimas | CSS | Iškart |
| Galerija → projektas | Ta pati nuotrauka virsta viršeliu, 0,46 s | Nuoroda | View Transitions (papildoma) | Išjungta |
| Nuotraukos pradžioje | Atsidengia iš šono slenkant | Slinktis, tik ≥900 px | view() su @supports | Matomos iškart |
| Mygtukai, meniu | Užpildas įslenka 0,28 s; paspaudus 0,98 | Hover / press | CSS | Tik spalva |
- Allowed patterns: none.
- Nejuda: H1 ir pirma nuotrauka įkeliant, tekstas slenkant, kainos skaičiai, sąrašai.
- Motion pass: animate – pasirinktos kreivės (0.23,1,0.32,1 įėjimui; 0.77,0,0.175,1 judėjimui), animuojami tik transform, opacity ir clip-path, kiekvienas judesys nutraukiamas be šuolio. choreograph – fronte juda vienas pagrindinis elementas, nuotraukos stovi, bėgelio žyma keičiasi kartu; atmestas antraštės žodžių įėjimas ir kortelių pakopinis atsiradimas.

## Pages & sections
Pradžia; Baldai + 5 grupės; Projektai + 9 pavyzdžiai; Mediena; Stalo konfigūratorius; Kainos; Kaip dirbame; Baldų priežiūra; Mano projektas; Užklausa; Kontaktai; Privatumas; 404.

## Acceptance criteria
- [x] Funkciniai testai, axe, 320–1920 px pločiai (žr. README ataskaitą).
- [x] H1 ir CTA telpa pirmame ekrane 390 × 844 ir 1440 × 900.
- [x] Sumažinto judesio režimas patikrintas testu.
- [ ] PHP forma patikrinta tikrame serveryje – **neatlikta**.
- [ ] Tikri kontaktai, kainos, darbų nuotraukos – laukiama verslo.
- [ ] Safari ir tikras telefonas – **netikrinta**.

## Decisions log
- 2026-12-23 – 0 € biudžetas: be mokamų nuotraukų ir bibliotekų.
- 2026-12-23 – paieška pašalinta: per mažai turinio, kad ji padėtų.
- 2026-12-23 – kainos grąžintos kaip pavyzdinės pagal naują užsakovo nurodymą (V2 jos buvo pašalintos).
- 2026-12-23 – 3D nekurtas: nėra modelių, o 2D brėžinys mastelyje atsako į pirkėjo klausimą.
- 2026-12-25 – testai leidžiami po vieną naršyklę: kompiuteris apkrovus kelis kartus išsijungė.

## Skills log
| Skill / reference | Step | Problem it solved | Benefit | Cost |
|---|---|---|---|---|
| art-direction (Taste Skill principai) | koncepcija | Atpažinti šabloniniai deriniai | Atmestas kreminis fonas su serifu | – |
| animate, choreograph (Emil Kowalski) | judesys | Ką animuoti ir ko ne | Vienas ryškus momentas, 0 animacijų įkeliant | – |
| web-motion-patterns (Motion Design principai) | judesys | Technologijos pasirinkimas | Be GSAP | – |
| lt-copywriting | tekstai | Bendrinės frazės | Tekstai remiasi matmenimis ir konstrukcija | – |
- „Awwwards / Awards Design Skill“, atskiri „Taste Skill“ ir „Motion Design Skill“ šiame kompiuteryje neįdiegti; naudoti jų principai iš aukščiau nurodytų skills ir tiesioginis Awwwards tyrimas.
