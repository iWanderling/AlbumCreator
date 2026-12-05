import type { LoginPayload, RegisterPayload } from "../types";

export const authApi = {
  checkAuth: () => {
    return fetch("/api/auth", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });
  },

  login: (payload: LoginPayload) => {
    return fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
  },

  register: (payload: RegisterPayload) => {
    return fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  }
}
