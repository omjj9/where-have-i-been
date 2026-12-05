"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMapEvents, ZoomControl } from "react-leaflet";
import LocatieFormulier, { type FormulierGegevens } from "./LocatieFormulier";
import FotoBekijker from "./FotoBekijker";
import LocatiePopup from "./LocatiePopup";
import VerwijderBevestiging from "./VerwijderBevestiging";
import { haalLocatiesOp, slaLocatieOp, verwijderLocatie } from "@/lib/opslag";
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
  const [kaart, setKaart] = useState<L.Map | null>(null);
  const [locaties, setLocaties] = useState<Locatie[]>([]);
  // De plek waar je net hebt geklikt en die nog niet is opgeslagen.
  const [nieuwePlek, setNieuwePlek] = useState<Plek | null>(null);
  // De locatie die je aan het aanpassen bent.
  const [teAanpassen, setTeAanpassen] = useState<Locatie | null>(null);
  // De locatie waarvan gevraagd wordt of je hem echt wilt verwijderen.
  const [teVerwijderen, setTeVerwijderen] = useState<Locatie | null>(null);
  // De foto's die groot getoond worden, en met welke foto we beginnen.
  const [bekijken, setBekijken] = useState<{ locatie: Locatie; start: number } | null>(null);

  // Haal bij het openen van de pagina de opgeslagen locaties op.
  useEffect(() => {
    haalLocatiesOp()
      .then(setLocaties)
      .catch(() => alert("De opgeslagen locaties konden niet worden geladen."));
  }, []);

  async function nieuweOpslaan(gegevens: FormulierGegevens) {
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

  async function aanpassingOpslaan(gegevens: FormulierGegevens) {
    if (!teAanpassen) return;
    const aangepast: Locatie = { ...teAanpassen, ...gegevens };
    try {
      await slaLocatieOp(aangepast);
      // Vervang de oude versie door de aangepaste versie.
      setLocaties((oud) => oud.map((l) => (l.id === aangepast.id ? aangepast : l)));
      setTeAanpassen(null);
    } catch {
      alert("Opslaan is niet gelukt. Probeer het opnieuw.");
    }
  }

  async function verwijderen() {
    if (!teVerwijderen) return;
    try {
      await verwijderLocatie(teVerwijderen.id);
      setLocaties((oud) => oud.filter((l) => l.id !== teVerwijderen.id));
      setTeVerwijderen(null);
    } catch {
      alert("Verwijderen is niet gelukt. Probeer het opnieuw.");
    }
  }

  return (
    <>
      <MapContainer
        center={BEGINPUNT}
        zoom={BEGINZOOM}
        zoomControl={false} // we zetten de zoomknoppen zelf rechtsboven, linksboven staat de titel
        scrollWheelZoom={true}
        ref={setKaart}
        style={{ height: "100%", width: "100%" }}
      >
        {/* De kaartafbeeldingen komen van OpenStreetMap. De bronvermelding is verplicht. */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="topright" />

        <KlikOpKaart onKlik={setNieuwePlek} />

        {/* Alle opgeslagen locaties */}
        {locaties.map((locatie) => (
          <Marker key={locatie.id} position={[locatie.lat, locatie.lng]}>
            <LocatiePopup
              locatie={locatie}
              onAanpassen={() => {
                kaart?.closePopup();
                setTeAanpassen(locatie);
              }}
              onVerwijderen={() => {
                kaart?.closePopup();
                setTeVerwijderen(locatie);
              }}
              onFotoKlik={(start) => setBekijken({ locatie, start })}
            />
          </Marker>
        ))}

        {/* De nieuwe plek, zolang het formulier open is */}
        {nieuwePlek && <Marker position={[nieuwePlek.lat, nieuwePlek.lng]} opacity={0.6} />}
      </MapContainer>

      {nieuwePlek && (
        <LocatieFormulier onOpslaan={nieuweOpslaan} onAnnuleren={() => setNieuwePlek(null)} />
      )}

      {teAanpassen && (
        <LocatieFormulier
          begin={teAanpassen}
          onOpslaan={aanpassingOpslaan}
          onAnnuleren={() => setTeAanpassen(null)}
        />
      )}

      {teVerwijderen && (
        <VerwijderBevestiging
          naam={teVerwijderen.naam}
          onVerwijderen={verwijderen}
          onAnnuleren={() => setTeVerwijderen(null)}
        />
      )}

      {bekijken && (
        <FotoBekijker
          titel={bekijken.locatie.naam}
          fotos={bekijken.locatie.fotos}
          start={bekijken.start}
          onSluiten={() => setBekijken(null)}
        />
      )}
    </>
  );
}
