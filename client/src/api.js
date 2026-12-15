// CampusKart · supplied in Week 10. One place that talks to your API.
//
// Use it from any page:
//   import { api } from "../api.js";
//   const products = await api("/api/products?category=BOOKS");
//   const order = await api("/api/orders", { method: "POST", body: { items, address } });
//
// If the server replies 400, 401, 403, 404 or 409, api() throws an Error whose
// .message is the server's own message, e.g. "Only 2 left of Scientific Calculator".

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// ---- Week 10 only: "Viewing as" ----
// Until real login (Week 11), the app pretends to be Priya (u1) or the Store Admin (u5)
// by sending the x-user-id header that your demoAuth middleware reads.
export const DEMO_USERS = [
  { id: "u1", label: "Priya (shopper)" },
  { id: "u5", label: "Store Admin" }
];

export function getViewingAs() {
  return localStorage.getItem("ck-viewing-as") || "u1";
}

export function setViewingAs(userId) {
  localStorage.setItem("ck-viewing-as", userId);
}

// ---- Week 11: real login ----
// AuthContext calls setToken() after login. When a token exists it is sent instead of x-user-id.
let token = null;

export function setToken(newToken) {
  token = newToken;
}

export async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json" };

  if (token) {
    headers.Authorization = "Bearer " + token; // Week 11 onwards
  } else {
    headers["x-user-id"] = getViewingAs(); // Week 10 only. Delete in Week 11.
  }

  const response = await fetch(API_URL + path, {
    method: options.method || "GET",
    headers: headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  // 204 No Content (e.g. after DELETE) has no body
  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data && data.message ? data.message : "Something went wrong");
  }
  return data;
}
