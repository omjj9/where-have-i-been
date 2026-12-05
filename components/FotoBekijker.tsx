"use client";

import Carousel from "react-bootstrap/Carousel";
import Modal from "react-bootstrap/Modal";
import FotoAfbeelding from "./FotoAfbeelding";
import type { Foto } from "@/lib/types";

type Props = {
  titel: string;
  fotos: Foto[];
  start: number; // welke foto je als eerste ziet
  onSluiten: () => void;
};

// Een groot venster om foto's te bekijken, met pijltjes naar de vorige en volgende foto.
export default function FotoBekijker({ titel, fotos, start, onSluiten }: Props) {
  const meerdere = fotos.length > 1;

  return (
    <Modal show onHide={onSluiten} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{titel}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0" style={{ background: "var(--paars)" }}>
        <Carousel
          defaultActiveIndex={start}
          interval={null} // niet vanzelf doorbladeren
          controls={meerdere}
          indicators={meerdere}
        >
          {fotos.map((foto, i) => (
            <Carousel.Item key={foto.id}>
              <FotoAfbeelding
                bestand={foto.bestand}
                alt={`${titel}, foto ${i + 1}`}
                className="d-block mx-auto"
                style={{ maxWidth: "100%", height: "70vh", objectFit: "contain" }}
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </Modal.Body>
    </Modal>
  );
}
