import Container from "react-bootstrap/Container";

// Tijdelijke startpagina. In fase 1 komt hier de kaart.
export default function Home() {
  return (
    <Container className="py-5">
      <h1>Where Have I Been</h1>
      <p className="lead">Hier komt de kaart met alle plekken waar ik geweest ben.</p>
    </Container>
  );
}
