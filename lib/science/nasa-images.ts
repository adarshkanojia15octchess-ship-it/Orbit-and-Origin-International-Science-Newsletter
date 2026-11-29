import { safeExternalUrl } from "@/lib/science/http";

type NasaSearchResponse = {
  collection?: {
    items?: Array<{
      data?: Array<{ title?: string; nasa_id?: string; description?: string }>;
      links?: Array<{ rel?: string; render?: string; href?: string }>;
    }>;
  };
};

type NasaAssetResponse = string[] | { collection?: { items?: Array<{ href?: string }> } };

async function largeAssetUrl(nasaId: string, fallback?: string): Promise<string | null> {
  try {
    const response = await fetch("https://images-api.nasa.gov/asset/" + encodeURIComponent(nasaId), {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) {
      const payload = await response.json() as NasaAssetResponse;
      const values = Array.isArray(payload)
        ? payload
        : (payload.collection?.items || []).map(item => item.href || "").filter(Boolean);
      const preferred = values.find(value => /~large\\.(?:jpe?g|png|tif|webp)$/i.test(value))
        || values.find(value => /~orig\\.(?:jpe?g|png|tif|webp)$/i.test(value))
        || values.find(value => /~medium\\.(?:jpe?g|png|webp)$/i.test(value));
      const safe = safeExternalUrl(preferred, ["images-assets.nasa.gov"]);
      if (safe) return safe;
    }
  } catch {
    // Keep the NASA search result available if the asset manifest is unavailable.
  }
  return safeExternalUrl(fallback, ["images-assets.nasa.gov"]);
}

export type NasaImage = {
  title: string;
  nasaId: string;
  imageUrl: string;
  description: string;
  pageUrl: string;
};

export async function searchNasaImage(query: string): Promise<NasaImage | null> {
  try {
    const url = new URL("https://images-api.nasa.gov/search");
    url.searchParams.set("q", query.slice(0, 120));
    url.searchParams.set("media_type", "image");
    url.searchParams.set("page_size", "8");
    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;
    const payload = await response.json() as NasaSearchResponse;
    for (const item of payload.collection?.items || []) {
      const record = item.data?.[0];
      const preview = item.links?.find(link => link.rel === "preview" && link.href);
      if (!record?.nasa_id) continue;
      const nasaId = record.nasa_id.slice(0, 80);
      const imageUrl = await largeAssetUrl(nasaId, preview?.href);
      if (!imageUrl) continue;
      return {
        title: (record.title || query).slice(0, 180),
        nasaId,
        imageUrl,
        description: (record.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 360),
        pageUrl: "https://images.nasa.gov/details/" + encodeURIComponent(record.nasa_id),
      };
    }
    return null;
  } catch {
    return null;
  }
}
