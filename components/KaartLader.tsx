"use client";

import dynamic from "next/dynamic";
import Spinner from "react-bootstrap/Spinner";

// Leaflet werkt alleen in de browser. Daarom laden we de kaart
// met ssr: false, zodat de server hem niet probeert te maken.
const Kaart = dynamic(() => import("./Kaart"), {
  ssr: false,
  loading: () => (
    <div className="d-flex h-100 align-items-center justify-content-center">
      <Spinner animation="border" variant="primary" role="status">
        <span className="visually-hidden">Kaart laden...</span>
      </Spinner>
    </div>
  ),
});

export default function KaartLader() {
  return <Kaart />;
}
