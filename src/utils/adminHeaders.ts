const TOKEN_KEY = "hddp_admin_token";

export class SessionExpiredError extends Error {
  constructor() {
    super("Session expired — please log in again.");
    this.name = "SessionExpiredError";
  }
}

export function buildAdminHeaders(): { Authorization: string; "Content-Type": string } {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

export function buildAdminHeadersNoContent(): { Authorization: string } {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return { Authorization: `Bearer ${token}` };
}

export async function adminFetch(url: string, init?: RequestInit): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...init?.headers,
    },
  });
  if (res.status === 401) throw new SessionExpiredError();
  return res;
}
