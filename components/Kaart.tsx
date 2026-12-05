"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer } from "react-leaflet";

// Het midden van Nederland, zodat je bij het openen het hele land ziet.
const BEGINPUNT: [number, number] = [52.1, 5.3];
const BEGINZOOM = 7;

export default function Kaart() {
  return (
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
    </MapContainer>
  );
}
