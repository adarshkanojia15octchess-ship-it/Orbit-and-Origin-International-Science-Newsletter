import type { Metadata } from "next";
import { searchNasaImage } from "@/lib/science/nasa-images";
import SkyExplorer from "./sky-explorer-client";

export const metadata: Metadata = {
  title: "Sky Explorer",
  description: "Explore our cosmic neighbourhood, curated astronomy references and specialist live-sky and NASA Eyes tools.",
};

export default async function SkyExplorerPage() {
  const neighbourhoodImages = await Promise.all([
    searchNasaImage("NASA Blue Marble Earth full planet photograph"),
    searchNasaImage("NASA Solar System planets Sun montage"),
    searchNasaImage("NASA Milky Way galaxy star field central bulge"),
    searchNasaImage("NASA cosmic web galaxies deep field filament structure"),
  ]);

  return <SkyExplorer neighbourhoodImages={neighbourhoodImages} />;
}
