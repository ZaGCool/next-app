"use client";

import { createAuthClient } from "better-auth/react";

function resolveAuthBaseURL() {
  if (typeof window !== "undefined") {
    return new URL("/api/auth", window.location.origin).toString();
  }

  const envUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;
  if (envUrl) {
    return envUrl;
  }

  const serverBase = process.env.BETTER_AUTH_URL;
  if (serverBase) {
    return new URL("/api/auth", serverBase).toString();
  }

  return "http://localhost:3000/api/auth";
}

const authBaseURL = resolveAuthBaseURL();

export const authClient = createAuthClient({
  baseURL: authBaseURL,
});
