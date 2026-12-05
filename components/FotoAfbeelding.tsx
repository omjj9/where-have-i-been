"use client";

import { useEffect, useRef } from "react";

type Props = {
  bestand: Blob;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
};

// Toont een foto die in de browser is opgeslagen.
export default function FotoAfbeelding({ bestand, alt, className, style }: Props) {
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Maak een tijdelijk adres voor het bestand, zodat <img> het kan tonen.
    const adres = URL.createObjectURL(bestand);
    if (img.current) img.current.src = adres;
    // Ruim het adres weer op als de foto van het scherm verdwijnt.
    return () => URL.revokeObjectURL(adres);
  }, [bestand]);

  // next/image werkt niet met bestanden uit de browser, daarom een gewone <img>.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={img} alt={alt} className={className} style={style} />;
}
