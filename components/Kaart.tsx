"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";
import LocatieFormulier, { type FormulierGegevens } from "./LocatieFormulier";
import { haalLocatiesOp, slaLocatieOp } from "@/lib/opslag";
import type { Locatie } from "@/lib/types";

// Leaflet vindt zijn eigen marker-plaatjes niet vanzelf in Next.js,
// dus we vertellen hem waar ze staan.
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon.src,
  iconRetinaUrl: markerIcon2x.src,
  shadowUrl: markerShadow.src,
});

// Het midden van Nederland, zodat je bij het openen het hele land ziet.
const BEGINPUNT: [number, number] = [52.1, 5.3];
const BEGINZOOM = 7;

type Plek = { lat: number; lng: number };

// Luistert naar klikken op de kaart.
function KlikOpKaart({ onKlik }: { onKlik: (plek: Plek) => void }) {
  useMapEvents({
    click: (e) => onKlik({ lat: e.latlng.lat, lng: e.latlng.lng }),
  });
  return null;
}

export default function Kaart() {
  const [locaties, setLocaties] = useState<Locatie[]>([]);
  // De plek waar je net hebt geklikt en die nog niet is opgeslagen.
  const [nieuwePlek, setNieuwePlek] = useState<Plek | null>(null);

  // Haal bij het openen van de pagina de opgeslagen locaties op.
  useEffect(() => {
    haalLocatiesOp()
      .then(setLocaties)
      .catch(() => alert("De opgeslagen locaties konden niet worden geladen."));
  }, []);

  async function opslaan(gegevens: FormulierGegevens) {
    if (!nieuwePlek) return;
    const locatie: Locatie = {
      id: crypto.randomUUID(),
      lat: nieuwePlek.lat,
      lng: nieuwePlek.lng,
      ...gegevens,
    };
    try {
      await slaLocatieOp(locatie);
      setLocaties((oud) => [...oud, locatie]);
      setNieuwePlek(null);
    } catch {
      alert("Opslaan is niet gelukt. Probeer het opnieuw.");
    }
  }

  return (
    <>
      <MapContainer
        center={BEGINPUNT}
        zoom={BEGINZOOM}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        {/* De kaartafbeeldingen komen van OpenStreetMap. De bronvermelding is verplicht. */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <KlikOpKaart onKlik={setNieuwePlek} />

        {/* Alle opgeslagen locaties */}
        {locaties.map((locatie) => (
          <Marker key={locatie.id} position={[locatie.lat, locatie.lng]} />
        ))}

        {/* De nieuwe plek, zolang het formulier open is */}
        {nieuwePlek && <Marker position={[nieuwePlek.lat, nieuwePlek.lng]} opacity={0.6} />}
      </MapContainer>

      {nieuwePlek && (
        <LocatieFormulier onOpslaan={opslaan} onAnnuleren={() => setNieuwePlek(null)} />
      )}
    </>
  );
}
