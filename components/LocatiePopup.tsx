"use client";

import Button from "react-bootstrap/Button";
import { Popup } from "react-leaflet";
import FotoAfbeelding from "./FotoAfbeelding";
import type { Locatie } from "@/lib/types";

type Props = {
  locatie: Locatie;
  onAanpassen: () => void;
  onVerwijderen: () => void;
  onFotoKlik: (index: number) => void;
};

// Maakt van "2026-07-14" de tekst "14 juli 2026".
function mooieDatum(datum: string): string {
  const [jaar, maand, dag] = datum.split("-").map(Number);
  return new Date(jaar, maand - 1, dag).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Het wolkje dat verschijnt als je op een marker klikt.
export default function LocatiePopup({ locatie, onAanpassen, onVerwijderen, onFotoKlik }: Props) {
  return (
    <Popup>
      <h6 className="popup-titel mb-1">{locatie.naam}</h6>
      {locatie.datum && <div className="text-muted small">{mooieDatum(locatie.datum)}</div>}
      {locatie.beschrijving && (
        // pre-line: enters in de beschrijving blijven zichtbaar
        <p className="my-2" style={{ whiteSpace: "pre-line" }}>
          {locatie.beschrijving}
        </p>
      )}
      {locatie.metWie && (
        <div className="small">
          <strong>Met:</strong> {locatie.metWie}
        </div>
      )}

      {locatie.fotos.length > 0 && (
        <div className="d-flex flex-wrap gap-1 mt-2">
          {locatie.fotos.map((foto, i) => (
            <button
              key={foto.id}
              type="button"
              className="p-0 border-0 bg-transparent"
              onClick={() => onFotoKlik(i)}
              aria-label={`Foto ${i + 1} groot bekijken`}
            >
              {/* Vaste grootte, zodat het wolkje niet verspringt tijdens het laden */}
              <FotoAfbeelding
                bestand={foto.bestand}
                alt={`${locatie.naam}, foto ${i + 1}`}
                className="rounded"
                style={{ width: 56, height: 56, objectFit: "cover" }}
              />
            </button>
          ))}
        </div>
      )}

      <div className="d-flex gap-2 mt-3">
        <Button size="sm" variant="primary" onClick={onAanpassen}>
          Aanpassen
        </Button>
        <Button size="sm" variant="outline-danger" onClick={onVerwijderen}>
          Verwijderen
        </Button>
      </div>
    </Popup>
  );
}
