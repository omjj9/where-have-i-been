import KaartLader from "@/components/KaartLader";

export default function Home() {
  // De kaart vult de hele pagina (vh-100 = 100% van de schermhoogte).
  return (
    <main className="vh-100">
      <KaartLader />
    </main>
  );
}
