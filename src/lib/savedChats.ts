import { SAVED_CHAT_TTL_MS } from "./constants";

export interface ChatMessage {
  id: string;
  mine: boolean;
  text: string;
  at: number;
}
export interface SavedChat {
  id: string;
  savedAt: number;
  messages: ChatMessage[];
}

const KEY = "buft.saved.v1";

function read(): SavedChat[] {
  try {
    const list: SavedChat[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    const fresh = list.filter((c) => Date.now() - c.savedAt < SAVED_CHAT_TTL_MS);
    if (fresh.length !== list.length) write(fresh);
    return fresh;
  } catch {
    return [];
  }
}
function write(list: SavedChat[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

export const listSavedChats = (): SavedChat[] => read().sort((a, b) => b.savedAt - a.savedAt);

export function saveChat(messages: ChatMessage[]): SavedChat {
  const chat: SavedChat = { id: crypto.randomUUID(), savedAt: Date.now(), messages };
  write([...read(), chat]);
  return chat;
}
export const deleteSavedChat = (id: string) => write(read().filter((c) => c.id !== id));
export const deleteAllSavedChats = () => write([]);
export const expiresInMs = (c: SavedChat) => Math.max(0, c.savedAt + SAVED_CHAT_TTL_MS - Date.now());
