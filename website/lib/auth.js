const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://admin.accolade-cert.com";

const TOKEN_KEY = "accolade_member_token";
const MEMBER_KEY = "accolade_member";

export function getAuthToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredMember() {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(MEMBER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persistAuth(token, member) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(MEMBER_KEY, JSON.stringify(member));
}

export function clearAuth() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(MEMBER_KEY);
}

async function authRequest(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  return { response, data };
}

export async function loginMember(payload) {
  const { response, data } = await authRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (response.ok && data.token && data.member) {
    persistAuth(data.token, data.member);
    return { ok: true, member: data.member, message: data.message };
  }

  return {
    ok: false,
    errors: data.errors || { identifier: [data.message || "Login failed."] },
  };
}

export async function registerMember(payload) {
  const { response, data } = await authRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (response.ok && data.token && data.member) {
    persistAuth(data.token, data.member);
    return { ok: true, member: data.member, message: data.message };
  }

  return {
    ok: false,
    errors: data.errors || { email: [data.message || "Registration failed."] },
  };
}

export async function fetchCurrentMember() {
  const token = getAuthToken();
  if (!token) return null;

  const { response, data } = await authRequest("/api/auth/me");

  if (response.ok && data.member) {
    localStorage.setItem(MEMBER_KEY, JSON.stringify(data.member));
    return data.member;
  }

  clearAuth();
  return null;
}

export async function logoutMember() {
  const token = getAuthToken();
  if (token) {
    await authRequest("/api/auth/logout", { method: "POST" });
  }
  clearAuth();
}

export async function updateMemberProfile(payload) {
  const body = {
    name: payload.name?.trim(),
    phone: payload.phone?.trim(),
  };

  if (payload.password?.trim()) {
    body.password = payload.password.trim();
  }

  const { response, data } = await authRequest("/api/auth/profile", {
    method: "PUT",
    body: JSON.stringify(body),
  });

  if (response.ok && data.member) {
    localStorage.setItem(MEMBER_KEY, JSON.stringify(data.member));
    return { ok: true, member: data.member, message: data.message };
  }

  if (response.status === 401) {
    clearAuth();
    return { ok: false, unauthorized: true, message: "Please log in again." };
  }

  if (response.status === 422) {
    return {
      ok: false,
      errors: data.errors || {},
      message: data.message || "Please correct the errors below.",
    };
  }

  return {
    ok: false,
    message: data.message || "Unable to update profile.",
  };
}

export async function fetchMyTrainingRegistrations() {
  const token = getAuthToken();
  if (!token) return { ok: false, unauthorized: true, registrations: [] };

  const { response, data } = await authRequest("/api/auth/training-registrations");

  if (response.ok) {
    return {
      ok: true,
      registrations: Array.isArray(data.registrations) ? data.registrations : [],
    };
  }

  if (response.status === 401) {
    clearAuth();
    return { ok: false, unauthorized: true, registrations: [] };
  }

  return {
    ok: false,
    registrations: [],
    message: data.message || "Unable to load your courses.",
  };
}

export async function submitTrainingRegistration(payload, idDocumentFile = null) {
  try {
    const token = getAuthToken();
    const formData = new FormData();

    formData.append("training_course_id", String(Number(payload.training_course_id)));

    Object.entries(payload).forEach(([key, value]) => {
      if (key === "training_course_id") return;
      if (value !== undefined && value !== null && value !== "") {
        formData.append(key, value);
      }
    });

    if (idDocumentFile) {
      formData.append("id_document", idDocumentFile);
    }

    const headers = { Accept: "application/json" };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}/api/training-registrations`, {
      method: "POST",
      headers,
      body: formData,
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok || response.status === 201) {
      return {
        ok: true,
        message:
          data?.message ||
          "Thank you. Your registration request has been received.",
        registration: data?.registration,
      };
    }

    if (response.status === 401) {
      clearAuth();
      return { ok: false, unauthorized: true, message: "Please log in to continue." };
    }

    if (response.status === 422) {
      return { ok: false, errors: data?.errors || {}, message: data?.message };
    }

    return {
      ok: false,
      message: data?.message || "Unable to submit registration.",
    };
  } catch {
    return {
      ok: false,
      message: "Unable to reach the server. Please check your connection and try again.",
    };
  }
}
