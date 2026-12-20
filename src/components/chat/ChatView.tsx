import { useEffect, useRef, useState } from "react";
import { Ban, Bookmark, Flag, LogOut, MoreVertical, SendHorizonal, SkipForward, UserPlus } from "lucide-react";
import { FRIEND_REQUEST_MIN_MESSAGES, MAX_MESSAGE_LENGTH } from "../../lib/constants";
import type { ChatMessage } from "../../lib/savedChats";

interface Props {
  messages: ChatMessage[];
  strangerTyping: boolean;
  strangerOnline: boolean;
  ended: boolean;
  onSend: (text: string) => void;
  onTyping: () => void;
  onNext: () => void;
  onLeave: () => void;
  onReport: () => void;
  onBlock: () => void;
  onSave: () => void;
  onFriendRequest: () => void;
}

const time = (t: number) => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function ChatView(p: Props) {
  const [text, setText] = useState("");
  const [menu, setMenu] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);
  const total = p.messages.length;
  const canFriend = total >= FRIEND_REQUEST_MIN_MESSAGES && p.messages.some((m) => m.mine) && p.messages.some((m) => !m.mine);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [total, p.strangerTyping]);

  const send = () => {
    const t = text.trim();
    if (!t || p.ended) return;
    p.onSend(t);
    setText("");
  };

  const item = "flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-pale/60";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="relative flex items-center justify-between border-b border-gold/30 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pale text-lg">🌻</div>
          <div>
            <p className="text-sm font-semibold leading-tight">Stranger</p>
            <p className="flex items-center gap-1.5 text-xs text-ink/60">
              <span className={`h-2 w-2 rounded-full ${p.strangerOnline && !p.ended ? "bg-green-500" : "bg-ink/30"}`} />
              {p.ended ? "Chat ended" : p.strangerOnline ? "Online" : "Reconnecting…"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="btn-soft !px-4 !py-2 text-sm" onClick={p.onNext}><SkipForward size={16} />Next</button>
          <button className="rounded-full p-2 hover:bg-ink/5" onClick={() => setMenu((m) => !m)} aria-label="More options" aria-expanded={menu}><MoreVertical size={20} /></button>
        </div>
        {menu && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setMenu(false)} />
            <div className="card animate-pop absolute right-3 top-14 z-20 w-56 overflow-hidden !rounded-2xl py-1">
              <button className={item} disabled={!canFriend || p.ended} onClick={() => { setMenu(false); p.onFriendRequest(); }}>
                <UserPlus size={16} /><span>{canFriend ? "Stay in touch" : `Stay in touch (after ${FRIEND_REQUEST_MIN_MESSAGES} messages)`}</span>
              </button>
              <button className={item} disabled={total === 0} onClick={() => { setMenu(false); p.onSave(); }}><Bookmark size={16} />Save chat on this device</button>
              <button className={item} onClick={() => { setMenu(false); p.onReport(); }}><Flag size={16} />Report</button>
              <button className={item} onClick={() => { setMenu(false); p.onBlock(); }}><Ban size={16} />Block</button>
              <button className={`${item} text-red-600`} onClick={() => { setMenu(false); p.onLeave(); }}><LogOut size={16} />Leave chat</button>
            </div>
          </>
        )}
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto bg-cream px-3 py-4 sm:px-6" aria-live="polite">
        <p className="mx-auto mb-3 w-fit rounded-full bg-pale px-4 py-1.5 text-xs font-medium text-ink/70">You are chatting with a stranger.</p>
        {p.messages.length === 0 && !p.ended && <p className="py-10 text-center text-sm text-ink/50">Say hi 👋 — someone real is waiting.</p>}
        {p.messages.map((m) => (
          <div key={m.id} className={`animate-pop flex ${m.mine ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] break-words rounded-3xl px-4 py-2.5 text-[15px] shadow-sm ${m.mine ? "rounded-br-md bg-ig text-white" : "rounded-bl-md bg-pale text-ink"}`}>
              <p className="whitespace-pre-wrap">{m.text}</p>
              <p className={`mt-1 text-[10px] ${m.mine ? "text-white/80" : "text-ink/50"}`}>{time(m.at)}</p>
            </div>
          </div>
        ))}
        {p.strangerTyping && !p.ended && (
          <div className="flex justify-start"><div className="flex gap-1 rounded-3xl rounded-bl-md bg-pale px-4 py-3" aria-label="Stranger is typing">
            {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-dot rounded-full bg-ink/60" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </div></div>
        )}
        {p.ended && (
          <div className="mx-auto mt-4 w-fit rounded-2xl bg-white px-4 py-3 text-center text-sm shadow-card">
            <p className="font-medium">This conversation has ended.</p>
            <button className="btn-primary mt-3 !py-2" onClick={p.onNext}>Find a new stranger</button>
          </div>
        )}
        <div ref={bottom} />
      </div>

      <form className="pb-safe flex items-end gap-2 border-t border-gold/30 bg-white px-3 pt-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <textarea
          value={text}
          rows={1}
          disabled={p.ended}
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={(e) => { setText(e.target.value); p.onTyping(); }}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={p.ended ? "Chat ended" : "Type a message…"}
          className="max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-gold/30 bg-cream px-4 py-3 text-[15px] outline-none focus:ring-4 focus:ring-gold/30 disabled:opacity-60"
          aria-label="Message"
        />
        <button type="submit" disabled={!text.trim() || p.ended} className="btn-primary !h-11 !w-11 !p-0" aria-label="Send"><SendHorizonal size={18} /></button>
      </form>
    </div>
  );
}
