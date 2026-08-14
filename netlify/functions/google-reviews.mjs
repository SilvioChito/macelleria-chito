// Proxies the Google Places API so the API key never reaches the browser.
// Returns the shop's current Google rating: { rating, total }.
//
// Required Netlify environment variables:
//   GOOGLE_PLACES_API_KEY — key with "Places API (New)" enabled
//   GOOGLE_PLACE_ID       — the shop's Google Place ID
//
// If either is missing the function answers 503 and the site falls back to the
// rating hardcoded in Reviews.jsx, so a misconfigured key can never break the page.

const PLACES_ENDPOINT = "https://places.googleapis.com/v1/places";

// In-memory cache. Only helps while a container stays warm, but it costs nothing
// and takes the edge off bursts that slip past the CDN.
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
let cached = null;

function json(body, { status = 200, cache = true } = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...(cache
        ? {
            "Cache-Control": "public, max-age=1800",
            "Netlify-CDN-Cache-Control":
              "public, s-maxage=21600, stale-while-revalidate=86400",
          }
        : { "Cache-Control": "no-store" }),
    },
  });
}

export default async function handler() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return json({ error: "not-configured" }, { status: 503, cache: false });
  }

  if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
    return json(cached.body);
  }

  try {
    const res = await fetch(`${PLACES_ENDPOINT}/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount",
      },
    });

    if (!res.ok) {
      return json(
        { error: "upstream", status: res.status },
        { status: 502, cache: false },
      );
    }

    const data = await res.json();

    if (typeof data.rating !== "number") {
      return json({ error: "no-rating" }, { status: 502, cache: false });
    }

    const body = {
      rating: data.rating,
      total: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
    };

    cached = { at: Date.now(), body };
    return json(body);
  } catch {
    return json({ error: "fetch-failed" }, { status: 502, cache: false });
  }
}
