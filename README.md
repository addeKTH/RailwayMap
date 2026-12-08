# RailwayMap: järnvägsbroar i Sverige

Webbapp (på svenska) med Sveriges järnvägsbroar på en karta: filter på bana, bandel, km, konstruktionstyp, längd
m.m., brolista från norr till söder bana för bana, infopanel och Excel-export för en bro, järnvägsnätet med
linjeklass, STH och spänningsfri temperatur, km-tal och driftplatser, utskrift av kartvyn. Ren JavaScript utan
byggsteg; kartan med MapLibre GL JS och en inbyggd offline-karta (PMTiles), bakgrundskarta från OpenStreetMap
med symbolen Online.

Live: https://addekth.github.io/RailwayMap/

| Fil | Innehåll |
|---|---|
| `index.html` | sidan |
| `app.js`, `style.css` | appen |
| `load.js` | läser startdata ur `data/` |
| `data/banor.json` | karta, järnvägsnät, km-tal, driftplatser och banor |
| `data/broar_jvg_bas.json` | broarna: bandel, km, namn, läge, stråk, längd, linjeklass och STH vid bron |
| `assets/` | typsnitt och ikoner (licens för typsnitten i `OFL.txt`) |
| `lib/` | MapLibre GL JS 6.20.0, PMTiles 4.5.0, Protomaps basemaps 5.7.2 (med licenser) |
| `count.js` | GoatCounter (besöksräkning) |

**Källor:** Trafikverkets nationella järnvägsdatabas NJDB (öppna data), © OpenStreetMap-bidragsgivare,
Protomaps; brolistan bygger på Trafikverkets uppgifter. Uppgifterna kan vara ofullständiga eller inaktuella och
ska kontrolleras mot gällande underlag av användaren.

Andréas Andersson, KTH, 2026
