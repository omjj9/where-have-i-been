"use client";

import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import FotoAfbeelding from "./FotoAfbeelding";
import { verkleinFoto } from "@/lib/fotos";
import type { Foto } from "@/lib/types";

// De gegevens die je in het formulier invult.
export type FormulierGegevens = {
  naam: string;
  beschrijving: string;
  datum: string;
  metWie: string;
  fotos: Foto[];
};

type Props = {
  // Bij aanpassen: de gegevens die al bekend zijn. Bij een nieuwe locatie: leeg.
  begin?: FormulierGegevens;
  onOpslaan: (gegevens: FormulierGegevens) => void;
  onAnnuleren: () => void;
};

// De datum van vandaag als "2026-07-14", in de tijd van je eigen computer.
function vandaag(): string {
  const nu = new Date();
  const maand = String(nu.getMonth() + 1).padStart(2, "0"); // januari is 0
  const dag = String(nu.getDate()).padStart(2, "0");
  return `${nu.getFullYear()}-${maand}-${dag}`;
}

// Een pop-upvenster om de gegevens van een locatie in te vullen of aan te passen.
export default function LocatieFormulier({ begin, onOpslaan, onAnnuleren }: Props) {
  const [naam, setNaam] = useState(begin?.naam ?? "");
  const [beschrijving, setBeschrijving] = useState(begin?.beschrijving ?? "");
  const [datum, setDatum] = useState(begin?.datum ?? vandaag());
  const [metWie, setMetWie] = useState(begin?.metWie ?? "");
  const [fotos, setFotos] = useState<Foto[]>(begin?.fotos ?? []);
  const [fotosBezig, setFotosBezig] = useState(false);

  // Wordt aangeroepen als je foto's hebt gekozen.
  async function fotosGekozen(event: React.ChangeEvent<HTMLInputElement>) {
    const gekozen = Array.from(event.target.files ?? []);
    event.target.value = ""; // zodat je dezelfde foto nog een keer kunt kiezen
    setFotosBezig(true);
    const nieuw: Foto[] = [];
    let mislukt = 0;
    for (const bestand of gekozen) {
      try {
        nieuw.push({ id: crypto.randomUUID(), bestand: await verkleinFoto(bestand) });
      } catch {
        mislukt++;
      }
    }
    setFotos((oud) => [...oud, ...nieuw]);
    setFotosBezig(false);
    if (mislukt > 0) {
      alert(`${mislukt} bestand(en) konden niet worden geopend. Kies een JPG- of PNG-foto.`);
    }
  }

  function fotoWeghalen(id: string) {
    setFotos((oud) => oud.filter((f) => f.id !== id));
  }

  function verstuur(event: React.FormEvent) {
    event.preventDefault(); // voorkomt dat de pagina opnieuw laadt
    onOpslaan({ naam: naam.trim(), beschrijving, datum, metWie, fotos });
  }

  return (
    <Modal show onHide={onAnnuleren} centered>
      <Form onSubmit={verstuur}>
        <Modal.Header closeButton>
          <Modal.Title>{begin ? "Locatie aanpassen" : "Nieuwe locatie"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3" controlId="naam">
            <Form.Label>Naam van de plek</Form.Label>
            <Form.Control
              value={naam}
              onChange={(e) => setNaam(e.target.value)}
              placeholder="Bijvoorbeeld: Eiffeltoren"
              required
              autoFocus
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="beschrijving">
            <Form.Label>Beschrijving</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={beschrijving}
              onChange={(e) => setBeschrijving(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="datum">
            <Form.Label>Datum</Form.Label>
            <Form.Control
              type="date"
              value={datum}
              onChange={(e) => setDatum(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="metWie">
            <Form.Label>Met wie was je daar?</Form.Label>
            <Form.Control
              value={metWie}
              onChange={(e) => setMetWie(e.target.value)}
              placeholder="Bijvoorbeeld: Sam en Noor"
            />
          </Form.Group>

          <Form.Group controlId="fotos">
            <Form.Label>Foto&apos;s</Form.Label>
            {fotos.length > 0 && (
              <div className="d-flex flex-wrap gap-3 mb-3 pt-1">
                {fotos.map((foto, i) => (
                  <div key={foto.id} className="position-relative">
                    <FotoAfbeelding
                      bestand={foto.bestand}
                      alt={`Foto ${i + 1}`}
                      className="rounded border"
                      style={{ width: 80, height: 80, objectFit: "cover" }}
                    />
                    {/* type="button", anders verstuurt deze knop het formulier */}
                    <button
                      type="button"
                      className="foto-weghalen"
                      onClick={() => fotoWeghalen(foto.id)}
                      aria-label={`Foto ${i + 1} weghalen`}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
            <Form.Control type="file" accept="image/*" multiple onChange={fotosGekozen} />
            {fotosBezig && <Form.Text>Foto&apos;s worden verwerkt...</Form.Text>}
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onAnnuleren}>
            Annuleren
          </Button>
          <Button variant="primary" type="submit" disabled={fotosBezig}>
            Opslaan
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
