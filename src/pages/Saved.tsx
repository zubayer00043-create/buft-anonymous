import { useState } from "react";
import { Bookmark, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { deleteAllSavedChats, deleteSavedChat, expiresInMs, listSavedChats } from "../lib/savedChats";

const hoursLeft = (ms: number) => `${Math.max(1, Math.ceil(ms / 3600000))}h left`;

export default function Saved() {
  const [chats, setChats] = useState(listSavedChats);
  const [open, setOpen] = useState<string | null>(null);
  const refresh = () => setChats(listSavedChats());

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="h-display text-3xl">Saved chats</h1>
        {chats.length > 0 && <button className="btn-ghost !px-3 !py-2 text-sm text-red-600" onClick={() => { if (confirm("Delete all saved chats?")) { deleteAllSavedChats(); refresh(); } }}><Trash2 size={16} />Delete all</button>}
      </div>
      <p className="mt-2 rounded-2xl bg-pale p-3 text-sm">Saved chats live only in this browser and are deleted automatically after 24 hours. Anyone who can use this device and browser may be able to read them.</p>

      {chats.length === 0 ? (
        <div className="py-16 text-center">
          <Bookmark className="mx-auto text-gold" size={44} />
          <p className="mt-3 font-semibold">Nothing saved</p>
          <p className="text-sm text-ink/70">Use the ⋮ menu in a chat to save it here.</p>
          <Link to="/" className="btn-primary mt-5">Back home</Link>
        </div>
      ) : (
        <ul className="mt-5 space-y-3">
          {chats.map((c) => (
            <li key={c.id} className="card p-4">
              <div className="flex items-center justify-between gap-2">
                <button className="text-left" onClick={() => setOpen(open === c.id ? null : c.id)}>
                  <p className="font-semibold">Chat with a stranger · {c.messages.length} messages</p>
                  <p className="text-xs text-ink/60">Saved {new Date(c.savedAt).toLocaleString()} · {hoursLeft(expiresInMs(c))}</p>
                </button>
                <button className="rounded-full p-2 text-red-600 hover:bg-red-50" aria-label="Delete chat" onClick={() => { deleteSavedChat(c.id); refresh(); }}><Trash2 size={18} /></button>
              </div>
              {open === c.id && (
                <div className="mt-3 space-y-2 border-t border-gold/20 pt-3">
                  {c.messages.map((m) => (
                    <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
                      <p className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm ${m.mine ? "bg-ig text-white" : "bg-pale"}`}>{m.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
