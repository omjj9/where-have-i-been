// Alles wat met opslaan te maken heeft, staat in dit bestand.
// Nu slaan we op in de browser (IndexedDB). Als we later een online
// database gebruiken, hoeven we alleen dit bestand te vervangen.

import type { Locatie } from "./types";

const DATABASE_NAAM = "where-have-i-been";
const DATABASE_VERSIE = 1;
const TABEL = "locaties";

// Opent de database in de browser. De eerste keer wordt de tabel aangemaakt.
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const verzoek = indexedDB.open(DATABASE_NAAM, DATABASE_VERSIE);

    verzoek.onupgradeneeded = () => {
      verzoek.result.createObjectStore(TABEL, { keyPath: "id" });
    };
    verzoek.onsuccess = () => resolve(verzoek.result);
    verzoek.onerror = () => reject(verzoek.error);
  });
}

// Haalt alle opgeslagen locaties op.
export async function haalLocatiesOp(): Promise<Locatie[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const verzoek = db.transaction(TABEL, "readonly").objectStore(TABEL).getAll();
    // Locaties van vóór fase 4 hebben nog geen foto's: geef ze een lege lijst.
    verzoek.onsuccess = () =>
      resolve(verzoek.result.map((l: Locatie) => ({ ...l, fotos: l.fotos ?? [] })));
    verzoek.onerror = () => reject(verzoek.error);
  });
}

// Slaat een locatie op. Bestaat die al (zelfde id), dan wordt hij overschreven.
export async function slaLocatieOp(locatie: Locatie): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transactie = db.transaction(TABEL, "readwrite");
    transactie.objectStore(TABEL).put(locatie);
    transactie.oncomplete = () => resolve();
    transactie.onerror = () => reject(transactie.error);
  });
}

// Verwijdert de locatie met dit id.
export async function verwijderLocatie(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transactie = db.transaction(TABEL, "readwrite");
    transactie.objectStore(TABEL).delete(id);
    transactie.oncomplete = () => resolve();
    transactie.onerror = () => reject(transactie.error);
  });
}
