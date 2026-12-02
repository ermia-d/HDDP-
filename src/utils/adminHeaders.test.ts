/**
 * Verifies the header-building utilities used by all admin mutation pages
 * (AdminCaseStudies, AdminTutorials, AdminTeam, AdminCommunity, AdminDatasets).
 *
 * The auth.headers bug that previously broke case study mutations was caused
 * by the Authorization header not reaching the server. These tests confirm
 * that buildAdminHeaders() always returns a correctly-formed Authorization
 * header — and therefore that any page using it will send the bearer token.
 *
 * buildAdminHeadersNoContent() is the multipart-upload variant (no Content-Type)
 * used by AdminDatasets file uploads.
 */
import { beforeEach, describe, it, expect } from "vitest";
import { buildAdminHeaders, buildAdminHeadersNoContent } from "./adminHeaders";

const TOKEN_KEY = "hddp_admin_token";

beforeEach(() => {
  localStorage.clear();
});

describe("buildAdminHeaders — admin mutation header construction", () => {
  it("includes Authorization: Bearer <token> when a token is stored", () => {
    localStorage.setItem(TOKEN_KEY, "test-jwt-abc123");
    const headers = buildAdminHeaders();
    expect(headers.Authorization).toBe("Bearer test-jwt-abc123");
  });

  it("includes Content-Type: application/json regardless of token state", () => {
    localStorage.setItem(TOKEN_KEY, "some-token");
    const headers = buildAdminHeaders();
    expect(headers["Content-Type"]).toBe("application/json");
  });

  it("returns an empty bearer token when no token is stored (unauthenticated → server will 401)", () => {
    const headers = buildAdminHeaders();
    expect(headers.Authorization).toBe("Bearer ");
  });

  it("updates when the token changes (re-login scenario)", () => {
    localStorage.setItem(TOKEN_KEY, "old-token");
    expect(buildAdminHeaders().Authorization).toBe("Bearer old-token");

    localStorage.setItem(TOKEN_KEY, "new-token-after-relogin");
    expect(buildAdminHeaders().Authorization).toBe("Bearer new-token-after-relogin");
  });

  it("uses exactly the key hddp_admin_token (regression: wrong key → empty token → 401)", () => {
    localStorage.setItem("wrong_key", "leaked-token");
    const headers = buildAdminHeaders();
    expect(headers.Authorization).toBe("Bearer ");
  });
});

describe("buildAdminHeadersNoContent — multipart-upload header construction", () => {
  it("includes Authorization: Bearer <token> when a token is stored", () => {
    localStorage.setItem(TOKEN_KEY, "upload-token-xyz");
    const headers = buildAdminHeadersNoContent();
    expect(headers.Authorization).toBe("Bearer upload-token-xyz");
  });

  it("does not include Content-Type (browser sets multipart boundary automatically)", () => {
    localStorage.setItem(TOKEN_KEY, "some-token");
    const headers = buildAdminHeadersNoContent();
    expect("Content-Type" in headers).toBe(false);
  });

  it("returns an empty bearer token when no token is stored", () => {
    const headers = buildAdminHeadersNoContent();
    expect(headers.Authorization).toBe("Bearer ");
  });

  it("uses exactly the key hddp_admin_token", () => {
    localStorage.setItem("wrong_key", "leaked-token");
    const headers = buildAdminHeadersNoContent();
    expect(headers.Authorization).toBe("Bearer ");
  });
});
