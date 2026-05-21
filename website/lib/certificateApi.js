const API_ROOT =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "").replace(/\/$/, "") ||
  "https://admin.accolade-cert.com";

async function apiGet(path, params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      query.set(key, String(value).trim());
    }
  });

  const url = query.toString()
    ? `${API_ROOT}${path}?${query.toString()}`
    : `${API_ROOT}${path}`;

  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    const error = new Error("Request failed");
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export function searchIsoCertificates(name, certificate) {
  return apiGet("/api/certificates/search", { name, certificate });
}

export function getIsoCertificate(id) {
  return apiGet(`/api/certificates/${id}`);
}

export function searchTrainingCertificates(name, certificate) {
  return apiGet("/api/training-certificates/search", { name, certificate });
}

export function getTrainingCertificate(id) {
  return apiGet(`/api/training-certificates/${id}`);
}

export function formatDisplayDate(value) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
