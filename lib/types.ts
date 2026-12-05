// Alle gegevens die we bij één plek bewaren.
export type Locatie = {
  id: string;
  lat: number; // breedtegraad
  lng: number; // lengtegraad
  naam: string;
  beschrijving: string;
  datum: string; // bijvoorbeeld "2026-07-14"
  metWie: string;
};
