"use client";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

type Props = {
  naam: string;
  onVerwijderen: () => void;
  onAnnuleren: () => void;
};

// Vraagt "Weet je het zeker?" voordat een locatie wordt verwijderd.
export default function VerwijderBevestiging({ naam, onVerwijderen, onAnnuleren }: Props) {
  return (
    <Modal show onHide={onAnnuleren} centered>
      <Modal.Header closeButton>
        <Modal.Title>Weet je het zeker?</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Wil je <strong>{naam}</strong> verwijderen? Dit kun je niet ongedaan maken.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onAnnuleren}>
          Annuleren
        </Button>
        <Button variant="danger" onClick={onVerwijderen}>
          Verwijderen
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
