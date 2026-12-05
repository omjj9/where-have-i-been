import KaartLader from "@/components/KaartLader";

export default function Home() {
  // De kaart vult de hele pagina (vh-100 = 100% van de schermhoogte).
  return (
    <main className="vh-100 position-relative">
      {/* Zwevend titelkaartje linksboven (opmaak in globals.css) */}
      <div className="titel-kaartje">
        <h1>Where Have I Been</h1>
        <p>Klik op de kaart om een plek toe te voegen ✨</p>
      </div>
      <KaartLader />
    </main>
  );
}
