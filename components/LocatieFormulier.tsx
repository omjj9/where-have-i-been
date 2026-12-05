"use client";

import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

// De gegevens die je in het formulier invult.
export type FormulierGegevens = {
  naam: string;
  beschrijving: string;
  datum: string;
  metWie: string;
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

  function verstuur(event: React.FormEvent) {
    event.preventDefault(); // voorkomt dat de pagina opnieuw laadt
    onOpslaan({ naam: naam.trim(), beschrijving, datum, metWie });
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

          <Form.Group controlId="metWie">
            <Form.Label>Met wie was je daar?</Form.Label>
            <Form.Control
              value={metWie}
              onChange={(e) => setMetWie(e.target.value)}
              placeholder="Bijvoorbeeld: Sam en Noor"
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onAnnuleren}>
            Annuleren
          </Button>
          <Button variant="primary" type="submit">
            Opslaan
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
