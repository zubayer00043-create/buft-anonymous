import type { Pool } from "./constants";

export interface Prefs {
  adultConfirmed: boolean;
  buftConfirmed: boolean;
  agreed: boolean;
  pool: Pool;
  interests: string[];
}

const KEY = "buft.prefs.v1";
const SESSION_KEY = "buft.session.v1";

export const defaultPrefs: Prefs = { adultConfirmed: false, buftConfirmed: false, agreed: false, pool: "buft", interests: [] };

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaultPrefs, ...JSON.parse(raw), pool: "buft" } : defaultPrefs;
  } catch {
    return defaultPrefs;
  }
}

export function savePrefs(p: Prefs) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...p, pool: "buft" })); } catch { /* storage unavailable */ }
}

export function isOnboarded(): boolean {
  const p = loadPrefs();
  return p.adultConfirmed && p.buftConfirmed && p.agreed;
}

/**
 * Random anonymous session ID (client-generated placeholder).
 * In Stage 2 the server issues the real, signed session token; this ID is never shown to other users.
 */
export function getSessionId(): string {
  try {
    const existing = localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    const id = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    localStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return "ephemeral";
  }
}
