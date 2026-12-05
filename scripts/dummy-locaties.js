// Testgegevens: 20 dummy-locaties over de hele wereld, met foto's.
//
// Zo gebruik je dit script:
//   1. Start de website met `npm run dev` en open http://localhost:3000
//   2. Open de console van je browser: F12 (Mac: Cmd+Option+J), tabblad "Console"
//   3. Kopieer dit hele bestand, plak het in de console en druk op Enter
//      (Chrome vraagt de eerste keer om eerst "allow pasting" te typen)
//   4. Typ daarna een van deze twee commando's en druk op Enter:
//        laadDummyLocaties()       -> zet de 20 dummy-locaties erin
//        verwijderDummyLocaties()  -> haalt alle dummy-locaties weer weg
//   5. Wacht op de melding "... ingeladen" en herlaad de pagina
//
// Nog een keer inladen kan gewoon: de dummy-locaties worden dan overschreven,
// niet dubbel toegevoegd. Je eigen locaties blijven altijd staan.
//
// FOTO'S
//   - Zet je testfoto's in de map public/dummy-fotos/
//     (die map staat in .gitignore, dus de foto's komen niet op GitHub of de website)
//   - Geef ze de namen die hieronder bij "fotos" staan, bijvoorbeeld "tafelberg-2.jpg".
//     Afspraak: naam-van-de-plek-nummer.jpg, kleine letters, geen spaties of accenten.
//   - Wil je een foto toevoegen? Zet hem in de map en zet de naam in de lijst.
//   - Ontbreekt een foto in de map, dan wordt hij overgeslagen en zie je een melding.
//   - De foto's worden verkleind, net als op de website (maximaal 1600 pixels).

const DUMMY_LOCATIES = [
  { naam: "Eiffeltoren", lat: 48.8584, lng: 2.2945, datum: "2024-04-12", metWie: "Sam en Noor",
    beschrijving: "Met de lift naar boven. Prachtig uitzicht over Parijs.",
    fotos: ["eiffeltoren-1.jpg"] },
  { naam: "Colosseum", lat: 41.8902, lng: 12.4922, datum: "2023-07-03", metWie: "Familie",
    beschrijving: "Heel warm, maar echt indrukwekkend.",
    fotos: ["colosseum-1.jpg"] },
  { naam: "Sagrada Família", lat: 41.4036, lng: 2.1744, datum: "2025-10-18", metWie: "Klas 5V",
    beschrijving: "Schoolreis naar Barcelona.\nDe glas-in-loodramen waren het mooist.",
    fotos: ["sagrada-familia-1.jpg", "sagrada-familia-2.jpg"] },
  { naam: "Big Ben", lat: 51.5007, lng: -0.1246, datum: "2022-12-28", metWie: "Oma",
    beschrijving: "",
    fotos: ["big-ben-1.jpg", "big-ben-2.jpg", "big-ben-3.webp"] },
  { naam: "Anne Frank Huis", lat: 52.3752, lng: 4.884, datum: "2026-03-08", metWie: "",
    beschrijving: "Van tevoren tickets kopen!",
    fotos: ["anne-frank-huis-1.jpg"] },
  { naam: "Akropolis", lat: 37.9715, lng: 23.7257, datum: "2021-08-15", metWie: "Ouders",
    beschrijving: "Vroeg in de ochtend gegaan vanwege de hitte.",
    fotos: ["akropolis-1.jpg"] },
  { naam: "Vrijheidsbeeld", lat: 40.6892, lng: -74.0445, datum: "2019-05-22", metWie: "Familie",
    beschrijving: "Met de boot vanaf Battery Park.",
    fotos: ["vrijheidsbeeld-1.jpg"] },
  { naam: "Golden Gate Bridge", lat: 37.8199, lng: -122.4783, datum: "2019-06-01", metWie: "Familie",
    beschrijving: "Overgefietst, heel veel wind en mist.",
    fotos: ["golden-gate-bridge-1.jpg"] },
  { naam: "Machu Picchu", lat: -13.1631, lng: -72.545, datum: "", metWie: "",
    beschrijving: "Wil ik nog een keer heen. (Test: locatie zonder datum)",
    fotos: ["machu-picchu-1.jpg", "machu-picchu-2.jpg"] },
  { naam: "Christus de Verlosser", lat: -22.9519, lng: -43.2105, datum: "2018-02-10", metWie: "Tante Ellen",
    beschrijving: "Tijdens carnaval in Rio.",
    fotos: ["christus-de-verlosser-1.jpg", "christus-de-verlosser-2.jpg"] },
  { naam: "Piramides van Gizeh", lat: 29.9792, lng: 31.1342, datum: "2020-01-04", metWie: "Ouders",
    beschrijving: "Op een kameel gereden.",
    fotos: ["piramides-van-gizeh-1.jpg"] },
  { naam: "Tafelberg", lat: -33.9628, lng: 18.4098, datum: "2024-12-30", metWie: "Sam",
    beschrijving: "Naar boven gelopen, met de kabelbaan terug.",
    fotos: ["tafelberg-1.jpg", "tafelberg-2.jpg", "tafelberg-3.jpg"] },
  { naam: "Taj Mahal", lat: 27.1751, lng: 78.0421, datum: "2017-11-11", metWie: "Ouders",
    beschrijving: "Bij zonsopkomst, bijna niemand er.",
    fotos: ["taj-mahal-1.jpg"] },
  { naam: "Chinese Muur (Mutianyu)", lat: 40.4319, lng: 116.5704, datum: "2017-11-20", metWie: "Ouders",
    beschrijving: "Met de rodelbaan naar beneden!",
    fotos: ["chinese-muur-1.jpg"] },
  { naam: "Fushimi Inari", lat: 34.9671, lng: 135.7727, datum: "2025-04-02", metWie: "Noor",
    beschrijving: "Duizenden oranje poorten.\nHelemaal tot de top gelopen.\nDuurde 2 uur.",
    fotos: ["fushimi-inari-1.jpg", "fushimi-inari-2.jpg"] },
  { naam: "Sydney Opera House", lat: -33.8568, lng: 151.2153, datum: "2023-01-01", metWie: "Familie",
    beschrijving: "Vuurwerk met oud en nieuw.",
    fotos: ["sydney-opera-house-1.jpg"] },
  { naam: "Milford Sound", lat: -44.6414, lng: 167.8974, datum: "2023-01-09", metWie: "Familie",
    beschrijving: "Boottocht tussen de fjorden, veel regen maar mooi.",
    fotos: ["milford-sound-1.jpg"] },
  { naam: "Angkor Wat", lat: 13.4125, lng: 103.867, datum: "2022-07-19", metWie: "Ouders",
    beschrijving: "",
    fotos: ["angkor-wat-1.jpg"] },
  { naam: "Hallgrímskirkja, Reykjavik", lat: 64.1417, lng: -21.9266, datum: "2026-02-14", metWie: "Sam, Noor en Daan",
    beschrijving: "'s Avonds het noorderlicht gezien!",
    fotos: ["hallgrimskirkja-1.jpg"] },
  { naam: "Chichén Itzá", lat: 20.6843, lng: -88.5678, datum: "2021-12-27", metWie: "Familie",
    beschrijving: "Een van de zeven nieuwe wereldwonderen.",
    fotos: ["chichen-itza-1.jpg"] },
];

// Moet hetzelfde zijn als in lib/opslag.ts
function openDummyDatabase() {
  return new Promise((resolve, reject) => {
    const verzoek = indexedDB.open("where-have-i-been", 1);
    verzoek.onupgradeneeded = () => verzoek.result.createObjectStore("locaties", { keyPath: "id" });
    verzoek.onsuccess = () => resolve(verzoek.result);
    verzoek.onerror = () => reject(verzoek.error);
  });
}

// Moet hetzelfde zijn als in lib/fotos.ts
async function verkleinDummyFoto(bestand) {
  const afbeelding = await createImageBitmap(bestand);
  const schaal = Math.min(1, 1600 / Math.max(afbeelding.width, afbeelding.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(afbeelding.width * schaal);
  canvas.height = Math.round(afbeelding.height * schaal);
  canvas.getContext("2d").drawImage(afbeelding, 0, 0, canvas.width, canvas.height);
  afbeelding.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Verkleinen mislukt"))), "image/jpeg", 0.85);
  });
}

// Haalt een foto op uit public/dummy-fotos/. Geeft null als dat niet lukt.
async function haalDummyFotoOp(bestandsnaam) {
  try {
    const antwoord = await fetch("/dummy-fotos/" + encodeURIComponent(bestandsnaam));
    if (!antwoord.ok) {
      console.warn(`Foto niet gevonden: public/dummy-fotos/${bestandsnaam}`);
      return null;
    }
    return await verkleinDummyFoto(await antwoord.blob());
  } catch {
    console.warn(`Foto kon niet worden geopend: public/dummy-fotos/${bestandsnaam}`);
    return null;
  }
}

window.laadDummyLocaties = async function () {
  console.log("Foto's ophalen en verkleinen...");

  // Eerst alle foto's ophalen. Dat moet vóór het opslaan, want de browser
  // sluit de database vanzelf als je tussendoor op iets anders wacht.
  const locaties = [];
  let aantalFotos = 0;
  for (const [i, { fotos: namen, ...gegevens }] of DUMMY_LOCATIES.entries()) {
    // Vaste id's die met "dummy-" beginnen, zodat we ze later kunnen herkennen.
    const id = "dummy-" + String(i + 1).padStart(2, "0");
    const fotos = [];
    for (const [j, naam] of namen.entries()) {
      const bestand = await haalDummyFotoOp(naam);
      if (bestand) fotos.push({ id: `${id}-foto-${j + 1}`, bestand });
    }
    aantalFotos += fotos.length;
    locaties.push({ id, ...gegevens, fotos });
  }

  // Dan alles in één keer opslaan.
  const db = await openDummyDatabase();
  const transactie = db.transaction("locaties", "readwrite");
  locaties.forEach((locatie) => transactie.objectStore("locaties").put(locatie));
  await new Promise((resolve, reject) => {
    transactie.oncomplete = resolve;
    transactie.onerror = () => reject(transactie.error);
  });
  console.log(`${locaties.length} dummy-locaties met ${aantalFotos} foto's ingeladen. Herlaad de pagina.`);
};

window.verwijderDummyLocaties = async function () {
  const db = await openDummyDatabase();
  const transactie = db.transaction("locaties", "readwrite");
  const tabel = transactie.objectStore("locaties");
  const sleutels = await new Promise((resolve, reject) => {
    const verzoek = tabel.getAllKeys();
    verzoek.onsuccess = () => resolve(verzoek.result);
    verzoek.onerror = () => reject(verzoek.error);
  });
  const dummies = sleutels.filter((id) => String(id).startsWith("dummy-"));
  dummies.forEach((id) => tabel.delete(id));
  await new Promise((resolve, reject) => {
    transactie.oncomplete = resolve;
    transactie.onerror = () => reject(transactie.error);
  });
  console.log(`${dummies.length} dummy-locaties verwijderd. Herlaad de pagina.`);
};

// We zetten de functies op "window", zodat je ze in de console kunt aanroepen.
console.log("Typ laadDummyLocaties() of verwijderDummyLocaties() en druk op Enter.");
