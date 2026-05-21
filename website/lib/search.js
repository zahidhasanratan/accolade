const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://admin.accolade-cert.com";

/**
 * @param {string} query
 * @returns {Promise<{ query: string, results: Array<{ type: string, typeLabel: string, title: string, subtitle?: string, url: string, score?: number }> }>}
 */
export async function fetchSiteSearch(query) {
  const q = query.trim();

  if (q.length < 2) {
    return { query: q, results: [] };
  }

  try {
    const response = await fetch(
      `${API_BASE}/api/search?${new URLSearchParams({ q })}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return { query: q, results: [] };
    }

    const data = await response.json();

    return {
      query: data?.query || q,
      results: Array.isArray(data?.results) ? data.results : [],
    };
  } catch {
    return { query: q, results: [] };
  }
}
