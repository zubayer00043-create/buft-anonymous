import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { WifiOff } from "lucide-react";
import ChatView from "../components/chat/ChatView";
import ReportModal from "../components/chat/ReportModal";
import Searching from "../components/chat/Searching";
import StatusScreen from "../components/StatusScreen";
import { hasBackend, isDevPreview } from "../lib/env";
import { isOnboarded } from "../lib/prefs";
import { saveChat, type ChatMessage } from "../lib/savedChats";
import type { ReportCategory } from "../lib/constants";

type Phase = "searching" | "chatting" | "ended";

/**
 * Chat page. UI + state machine are complete.
 * The realtime transport (matchmaking, messaging, typing, reports) is connected in Stages 3-5.
 * Until the Supabase backend is configured, real users cannot be matched, so we show a recovery
 * screen instead of fake strangers. `npm run dev` with `?preview=1` shows a design-only preview.
 */
export default function Chat() {
  const nav = useNavigate();
  const [phase, setPhase] = useState<Phase>("searching");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [report, setReport] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [slow, setSlow] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  const slowTimer = useRef<number>();

  const flash = useCallback((t: string) => { setToast(t); window.setTimeout(() => setToast(null), 2800); }, []);

  useEffect(() => {
    const up = () => setOnline(true), down = () => setOnline(false);
    window.addEventListener("online", up); window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, []);

  // Design preview only (dev builds): pretend a match arrives after 2s.
  useEffect(() => {
    if (!isDevPreview || phase !== "searching") return;
    const t = window.setTimeout(() => {
      setMessages([
        { id: "1", mine: false, text: "Hey! What's your favourite thing about campus?", at: Date.now() - 60000 },
        { id: "2", mine: true, text: "Honestly the evening canteen 😄", at: Date.now() - 30000 },
      ]);
      setPhase("chatting");
    }, 2000);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "searching") return;
    setSlow(false);
    slowTimer.current = window.setTimeout(() => setSlow(true), 20000);
    return () => clearTimeout(slowTimer.current);
  }, [phase]);

  if (!isOnboarded()) return <Navigate to="/start" replace />;

  if (!hasBackend && !isDevPreview) {
    return (
      <StatusScreen
        icon={<WifiOff size={56} className="text-gold" />}
        title="Server not connected yet"
        message="Matching needs the real-time backend. Finish the Supabase setup (Stage 2) and add your keys to .env.local, then reload."
        actions={<><button className="btn-primary" onClick={() => location.reload()}>Try again</button><Link to="/" className="btn-soft">Home</Link></>}
      />
    );
  }

  if (!online) {
    return (
      <StatusScreen
        icon={<WifiOff size={56} className="text-gold" />}
        title="You're offline"
        message="Check your connection. We'll reconnect automatically when you're back."
        actions={<button className="btn-primary" onClick={() => location.reload()}>Reload</button>}
      />
    );
  }

  const findNext = () => { setMessages([]); setPhase("searching"); };

  // Transport hooks — replaced by the realtime service in Stage 3.
  const send = (text: string) => setMessages((m) => [...m, { id: crypto.randomUUID(), mine: true, text, at: Date.now() }]);
  const endChat = () => setPhase("ended");

  return (
    <div className="h-screen-dvh -mb-px flex flex-col bg-cream">
      <div className="flex min-h-0 flex-1 flex-col">
        {phase === "searching" ? (
          <Searching waiting={null} online={null} slow={slow} onCancel={() => nav("/")} onRandom={() => flash("Random matching comes online in Stage 4.")} />
        ) : (
          <ChatView
            messages={messages}
            strangerTyping={false}
            strangerOnline={phase === "chatting"}
            ended={phase === "ended"}
            onSend={send}
            onTyping={() => {}}
            onNext={findNext}
            onLeave={() => { endChat(); nav("/"); }}
            onReport={() => setReport(true)}
            onBlock={() => { endChat(); flash("Stranger blocked. They won't be matched with you again."); }}
            onSave={() => { saveChat(messages); flash("Saved on this device for 24 hours."); }}
            onFriendRequest={() => flash("Friend request sent. They must accept first.")}
          />
        )}
      </div>
      {report && <ReportModal onClose={() => setReport(false)} onSubmit={(_c: ReportCategory) => { setReport(false); endChat(); flash("Report submitted. Chat ended."); }} />}
      {toast && <div className="animate-pop fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm text-white shadow-card">{toast}</div>}
    </div>
  );
}
