# Plan: Where Have I Been

Een website met een kaart waarop je plekken markeert waar je geweest bent. Bij elke plek kun je foto's, een beschrijving, een datum en de mensen met wie je er was opslaan.

We bouwen de website in fases: eerst de eenvoudige basis, daarna de extra's.

---

## Fase 0: Overstappen van Tailwind naar Bootstrap

Het project is aangemaakt met Tailwind CSS. We gebruiken in plaats daarvan Bootstrap.

- [x] Tailwind verwijderen:
  - de pakketten `tailwindcss` en `@tailwindcss/turbopack` uit `package.json`
  - `@import "tailwindcss";` uit `app/globals.css`
  - de Tailwind-instelling uit `next.config.ts`
  - de Tailwind-classes uit de voorbeeldpagina `app/page.tsx` (die vervangen we toch door de kaart)
- [x] Bootstrap installeren (`bootstrap` en `react-bootstrap`)
- [x] Bootstrap laden in `app/layout.tsx`
- [x] Controleren dat de website nog start (`npm run dev`) en bouwt (`npm run build`)

## Fase 1: De kaart

- [x] Een kaart die de hele pagina vult
- [x] Inzoomen en uitzoomen (met de knoppen, het scrollwiel of twee vingers op een telefoon)
- [x] Over de kaart slepen om te verschuiven

## Fase 2: Locaties toevoegen

- [x] Op de kaart klikken om een nieuwe locatie te plotten
- [x] Er verschijnt een marker op die plek
- [x] Er opent een formulier met:
  - **Naam** van de plek (bijvoorbeeld "Eiffeltoren")
  - **Beschrijving**
  - **Datum** waarop je er was
  - **Met wie** je er was
- [x] Opslaan in de browser, zodat de locatie er nog staat als je de pagina opnieuw opent

## Fase 3: Locaties bekijken, aanpassen en verwijderen

- [x] Op een marker klikken om de gegevens te zien
- [x] Knop **Aanpassen**: de gegevens wijzigen
- [x] Knop **Verwijderen**: de locatie weghalen (met de vraag "Weet je het zeker?")

## Fase 4: Foto's

- [x] Eén of meer foto's uploaden bij een locatie
- [x] De foto's bekijken als je op de marker klikt
- [x] Een foto weer verwijderen

---

## Later (extra's)

### Zoeken op adres
- [ ] Een zoekbalk waarin je een adres of plaatsnaam typt
- [ ] De kaart zoekt de plek op en zoomt erheen
- [ ] Vanaf daar kun je meteen een locatie toevoegen

### Inloggen en online database
- [ ] Inloggen (authenticatie), zodat iedere gebruiker een eigen account heeft
- [ ] Iedere gebruiker ziet alleen zijn of haar eigen locaties
- [ ] Locaties en foto's opslaan in een online database in plaats van in de browser
- [ ] Je locaties zien op elk apparaat (laptop, telefoon)
- [ ] Locaties die al in de browser staan overzetten naar de database

### Markers aanpassen
- [ ] De kleur van een marker kiezen
- [ ] Het icoontje van een marker kiezen (bijvoorbeeld 🏖️ strand, 🏔️ bergen, 🍕 eten)

---

## Techniek (voorstel)

| Onderdeel | Keuze | Waarom |
|---|---|---|
| Website | Next.js (al ingesteld) | Het project gebruikt dit al |
| Opmaak | [Bootstrap](https://getbootstrap.com/) met [React-Bootstrap](https://react-bootstrap.github.io/) | Kant-en-klare onderdelen zoals knoppen, formulieren en pop-upvensters. Daarmee zijn de formulieren en de knoppen "Aanpassen" en "Verwijderen" snel te maken. |
| Kaart | [Leaflet](https://leafletjs.com/) met [react-leaflet](https://react-leaflet.js.org/) | Gratis, veel gebruikt en makkelijk te leren |
| Kaartafbeeldingen | [OpenStreetMap](https://www.openstreetmap.org/) | Gratis, geen account of API-sleutel nodig |
| Opslag (nu) | IndexedDB in de browser | Eenvoudig, geen account nodig, en foto's passen erin |
| Inloggen en database (later) | Nog te kiezen, bijvoorbeeld [Supabase](https://supabase.com/) | Supabase heeft inloggen, een database en opslag voor foto's in één dienst, met een gratis versie |
| Zoeken op adres (later) | [Nominatim](https://nominatim.org/) van OpenStreetMap | Gratis, past bij OpenStreetMap |

## Opslag van de gegevens

**Besloten:** we beginnen met opslaan in de browser. Later stappen we over op een online database met inloggen (zie "Later" hierboven).

### Nu: in de browser (IndexedDB)
- De locaties en foto's worden opgeslagen in de browser zelf.
- Geen account of database nodig, dus we kunnen snel beginnen.
- Foto's worden voor het opslaan verkleind tot maximaal 1600 pixels (langste kant), zodat de browser niet vol raakt.
- Let op: de gegevens staan alleen op het apparaat en in de browser waarmee je ze hebt toegevoegd. Als je de browsergegevens wist, ben je alles kwijt.

### Voorbereiden op later
- We zetten alle code voor opslaan, ophalen, aanpassen en verwijderen in **één apart bestand** (bijvoorbeeld `lib/opslag.ts`).
- Als we later overstappen op een database, hoeven we alleen dat bestand te vervangen. De rest van de website blijft hetzelfde.

---

## Testgegevens

Met het script `scripts/dummy-locaties.js` laad je 20 dummy-locaties in de browser. Uitleg staat bovenaan het bestand.

### Foto's bij de dummy-locaties

- [x] Eigen testfoto's komen in de map `public/dummy-fotos/`
- [x] Die map komt in `.gitignore`, zodat de foto's niet op GitHub en niet op de echte website komen. Ze staan alleen op je eigen computer.
- [x] In het script krijgt elke dummy-locatie een lijst met bestandsnamen, bijvoorbeeld `fotos: ["eiffeltoren-1.jpg", "eiffeltoren-2.jpg"]`. Je zet foto's met precies die namen in de map. (Het script kan niet zelf in de map kijken, daarom staan de namen in het script.)
- [x] Het script haalt de foto's op en verkleint ze op dezelfde manier als de website (maximaal 1600 pixels).
- [x] Ontbreekt een foto in de map, dan slaat het script die over en meldt het welke foto mist. De rest wordt gewoon ingeladen.
- [x] Bovenaan het script komt uitleg over waar de foto's moeten staan en hoe ze moeten heten
