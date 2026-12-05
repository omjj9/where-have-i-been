// Foto's van een telefoon zijn vaak 5 tot 10 MB. We maken ze kleiner
// voordat we ze opslaan, zodat de browser niet vol raakt.

const MAX_PIXELS = 1600; // de langste kant wordt maximaal zo groot
const KWALITEIT = 0.85; // JPEG-kwaliteit van 0 tot 1

export async function verkleinFoto(bestand: File): Promise<Blob> {
  // Lees de foto in. Lukt dat niet, dan kan de browser dit bestandstype niet tonen.
  const afbeelding = await createImageBitmap(bestand);

  const schaal = Math.min(1, MAX_PIXELS / Math.max(afbeelding.width, afbeelding.height));
  const breedte = Math.round(afbeelding.width * schaal);
  const hoogte = Math.round(afbeelding.height * schaal);

  // Teken de foto kleiner op een onzichtbaar canvas.
  const canvas = document.createElement("canvas");
  canvas.width = breedte;
  canvas.height = hoogte;
  canvas.getContext("2d")!.drawImage(afbeelding, 0, 0, breedte, hoogte);
  afbeelding.close();

  // Maak er weer een JPEG-bestand van.
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Verkleinen mislukt"))),
      "image/jpeg",
      KWALITEIT,
    );
  });
}
