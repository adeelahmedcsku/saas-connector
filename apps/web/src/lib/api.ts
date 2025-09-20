import axios from "axios";

/**
 * Prefer using the Vite proxy (vite.config.ts) so baseURL can remain "/".
 * If you don't use a proxy, set VITE_API_URL=http://localhost:3001 in apps/web/.env.
 */
const baseURL =  "/";

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" }
});

// Optional: minimal response/error logging (comment out if noisy)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API error:", err?.response?.status, err?.response?.data || err.message);
    return Promise.reject(err);
  }
);
