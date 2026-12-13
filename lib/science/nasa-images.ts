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

// NASA's asset manifest uses http:// for some files on its own CDN.
// Upgrade only that exact host to HTTPS before passing it through the allow-list.
function safeNasaAssetUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const parsed = new URL(value);
    if (parsed.hostname !== "images-assets.nasa.gov" || parsed.username || parsed.password || parsed.port) return null;
    if (parsed.protocol === "http:") parsed.protocol = "https:";
    return safeExternalUrl(parsed.toString(), ["images-assets.nasa.gov"]);
  } catch {
    return null;
  }
}

async function largeAssetUrl(nasaId: string, fallback?: string, signal?: AbortSignal): Promise<string | null> {
  try {
    const response = await fetch("https://images-api.nasa.gov/asset/" + encodeURIComponent(nasaId), {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
      signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(8000)]) : AbortSignal.timeout(8000),
    });
    if (response.ok) {
      const payload = await response.json() as NasaAssetResponse;
      const values = Array.isArray(payload)
        ? payload
        : (payload.collection?.items || []).map(item => item.href || "").filter(Boolean);
      const isBrowserRenderable = (value: string) => {
        const path = value.toLowerCase().split("?")[0];
        return [".jpg", ".jpeg", ".png", ".webp"].some(extension => path.endsWith(extension));
      };

      // Validate each candidate before moving on. An invalid large/original
      // rendition must not hide a perfectly usable medium or small rendition.
      for (const rendition of ["large", "orig", "medium", "small"]) {
        for (const candidate of values) {
          if (!candidate.includes("~" + rendition + ".") || !isBrowserRenderable(candidate)) continue;
          const safe = safeNasaAssetUrl(candidate);
          if (safe) return safe;
        }
      }
    }
  } catch {
    // Keep the NASA search result available if the asset manifest is unavailable.
  }
  // The search response already supplied this validated preview. If only the
  // optional asset-manifest lookup is cancelled, keep the preview and do not retry.
  return safeNasaAssetUrl(fallback);
}

export type NasaImage = {
  title: string;
  nasaId: string;
  imageUrl: string;
  description: string;
  pageUrl: string;
};

export async function searchNasaImage(query: string, signal?: AbortSignal): Promise<NasaImage | null> {
  try {
    const url = new URL("https://images-api.nasa.gov/search");
    url.searchParams.set("q", query.slice(0, 120));
    url.searchParams.set("media_type", "image");
    url.searchParams.set("page_size", "8");
    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
      signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(10000)]) : AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;
    const payload = await response.json() as NasaSearchResponse;
    for (const item of payload.collection?.items || []) {
      const record = item.data?.[0];
      const preview = item.links?.find(link => link.rel === "preview" && link.href);
      if (!record?.nasa_id) continue;
      const nasaId = record.nasa_id.slice(0, 80);
      const imageUrl = await largeAssetUrl(nasaId, preview?.href, signal);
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


/**
 * Resolve a group of NASA images under one shared deadline.
 * Individual searches still validate NASA hosts and asset renditions;
 * this wrapper prevents one slow manifest from holding an entire page open.
 */
export async function searchNasaImages(
  queries: readonly string[],
  deadlineMs = 4500,
): Promise<(NasaImage | null)[]> {
  const safeDeadlineMs = Number.isFinite(deadlineMs)
    ? Math.max(250, Math.min(deadlineMs, 10000))
    : 4500;
  const controller = new AbortController();
  const deadline = setTimeout(
    () => controller.abort(new Error("NASA image batch deadline reached")),
    safeDeadlineMs,
  );

  const results: (NasaImage | null)[] = Array.from({ length: queries.length }, () => null);
  let nextIndex = 0;
  const maxConcurrentSearches = Math.min(3, queries.length);

  try {
    await Promise.all(
      Array.from({ length: maxConcurrentSearches }, async () => {
        while (!controller.signal.aborted) {
          const currentIndex = nextIndex++;
          if (currentIndex >= queries.length) return;
          results[currentIndex] = await searchNasaImage(queries[currentIndex], controller.signal);
        }
      }),
    );
    return results;
  } finally {
    clearTimeout(deadline);
    controller.abort();
  }
}
