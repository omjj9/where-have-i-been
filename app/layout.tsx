import type { Metadata } from "next";
import { Pacifico, Quicksand } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

// Lettertypes van Google Fonts. Next.js zet ze zelf op de server,
// dus er is geen extra pakket nodig.
const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand", // voor alle tekst
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400", // Pacifico heeft maar één dikte
  variable: "--font-pacifico", // voor titels
});

export const metadata: Metadata = {
  title: "Where Have I Been",
  description: "Een kaart met alle plekken waar ik geweest ben",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${quicksand.variable} ${pacifico.variable}`}>
      <body>{children}</body>
    </html>
  );
}
