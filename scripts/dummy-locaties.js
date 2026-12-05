// Testgegevens: 20 dummy-locaties over de hele wereld.
//
// Zo gebruik je dit script:
//   1. Start de website met `npm run dev` en open http://localhost:3000
//   2. Open de console van je browser: F12 (Mac: Cmd+Option+J), tabblad "Console"
//   3. Kopieer dit hele bestand, plak het in de console en druk op Enter
//      (Chrome vraagt de eerste keer om eerst "allow pasting" te typen)
//   4. Typ daarna een van deze twee commando's en druk op Enter:
//        laadDummyLocaties()       -> zet de 20 dummy-locaties erin
//        verwijderDummyLocaties()  -> haalt alle dummy-locaties weer weg
//   5. Herlaad de pagina
//
// Nog een keer inladen kan gewoon: de dummy-locaties worden dan overschreven,
// niet dubbel toegevoegd. Je eigen locaties blijven altijd staan.

const DUMMY_LOCATIES = [
  { naam: "Eiffeltoren", lat: 48.8584, lng: 2.2945, datum: "2024-04-12", metWie: "Sam en Noor",
    beschrijving: "Met de lift naar boven. Prachtig uitzicht over Parijs." },
  { naam: "Colosseum", lat: 41.8902, lng: 12.4922, datum: "2023-07-03", metWie: "Familie",
    beschrijving: "Heel warm, maar echt indrukwekkend." },
  { naam: "Sagrada Família", lat: 41.4036, lng: 2.1744, datum: "2025-10-18", metWie: "Klas 5V",
    beschrijving: "Schoolreis naar Barcelona.\nDe glas-in-loodramen waren het mooist." },
  { naam: "Big Ben", lat: 51.5007, lng: -0.1246, datum: "2022-12-28", metWie: "Oma",
    beschrijving: "" },
  { naam: "Anne Frank Huis", lat: 52.3752, lng: 4.884, datum: "2026-03-08", metWie: "",
    beschrijving: "Van tevoren tickets kopen!" },
  { naam: "Akropolis", lat: 37.9715, lng: 23.7257, datum: "2021-08-15", metWie: "Ouders",
    beschrijving: "Vroeg in de ochtend gegaan vanwege de hitte." },
  { naam: "Vrijheidsbeeld", lat: 40.6892, lng: -74.0445, datum: "2019-05-22", metWie: "Familie",
    beschrijving: "Met de boot vanaf Battery Park." },
  { naam: "Golden Gate Bridge", lat: 37.8199, lng: -122.4783, datum: "2019-06-01", metWie: "Familie",
    beschrijving: "Overgefietst, heel veel wind en mist." },
  { naam: "Machu Picchu", lat: -13.1631, lng: -72.545, datum: "", metWie: "",
    beschrijving: "Wil ik nog een keer heen. (Test: locatie zonder datum)" },
  { naam: "Christus de Verlosser", lat: -22.9519, lng: -43.2105, datum: "2018-02-10", metWie: "Tante Ellen",
    beschrijving: "Tijdens carnaval in Rio." },
  { naam: "Piramides van Gizeh", lat: 29.9792, lng: 31.1342, datum: "2020-01-04", metWie: "Ouders",
    beschrijving: "Op een kameel gereden." },
  { naam: "Tafelberg", lat: -33.9628, lng: 18.4098, datum: "2024-12-30", metWie: "Sam",
    beschrijving: "Naar boven gelopen, met de kabelbaan terug." },
  { naam: "Taj Mahal", lat: 27.1751, lng: 78.0421, datum: "2017-11-11", metWie: "Ouders",
    beschrijving: "Bij zonsopkomst, bijna niemand er." },
  { naam: "Chinese Muur (Mutianyu)", lat: 40.4319, lng: 116.5704, datum: "2017-11-20", metWie: "Ouders",
    beschrijving: "Met de rodelbaan naar beneden!" },
  { naam: "Fushimi Inari", lat: 34.9671, lng: 135.7727, datum: "2025-04-02", metWie: "Noor",
    beschrijving: "Duizenden oranje poorten.\nHelemaal tot de top gelopen.\nDuurde 2 uur." },
  { naam: "Sydney Opera House", lat: -33.8568, lng: 151.2153, datum: "2023-01-01", metWie: "Familie",
    beschrijving: "Vuurwerk met oud en nieuw." },
  { naam: "Milford Sound", lat: -44.6414, lng: 167.8974, datum: "2023-01-09", metWie: "Familie",
    beschrijving: "Boottocht tussen de fjorden, veel regen maar mooi." },
  { naam: "Angkor Wat", lat: 13.4125, lng: 103.867, datum: "2022-07-19", metWie: "Ouders",
    beschrijving: "" },
  { naam: "Hallgrímskirkja, Reykjavik", lat: 64.1417, lng: -21.9266, datum: "2026-02-14", metWie: "Sam, Noor en Daan",
    beschrijving: "'s Avonds het noorderlicht gezien!" },
  { naam: "Chichén Itzá", lat: 20.6843, lng: -88.5678, datum: "2021-12-27", metWie: "Familie",
    beschrijving: "Een van de zeven nieuwe wereldwonderen." },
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

window.laadDummyLocaties = async function () {
  const db = await openDummyDatabase();
  const transactie = db.transaction("locaties", "readwrite");
  DUMMY_LOCATIES.forEach((locatie, i) => {
    // Vaste id's die met "dummy-" beginnen, zodat we ze later kunnen herkennen.
    const id = "dummy-" + String(i + 1).padStart(2, "0");
    transactie.objectStore("locaties").put({ id, ...locatie });
  });
  await new Promise((resolve, reject) => {
    transactie.oncomplete = resolve;
    transactie.onerror = () => reject(transactie.error);
  });
  console.log(`${DUMMY_LOCATIES.length} dummy-locaties ingeladen. Herlaad de pagina.`);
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
