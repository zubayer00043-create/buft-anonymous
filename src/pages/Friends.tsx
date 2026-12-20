import { Heart, KeyRound, WifiOff } from "lucide-react";
import { Link } from "react-router-dom";
import { hasBackend } from "../lib/env";

export default function Friends() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="h-display text-3xl">Anonymous friends</h1>
      <p className="mt-2 text-ink/70">After you and a stranger exchange at least 10 messages, either of you can ask to stay in touch. Friendship only starts when the other person accepts.</p>

      {!hasBackend && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-pale p-4 text-sm">
          <WifiOff className="mt-0.5 shrink-0 text-ig" size={18} />
          <p>Friends are stored on the server, so this page activates after the backend is connected (Stages 2 and 6).</p>
        </div>
      )}

      <div className="card mt-6 py-14 text-center">
        <Heart className="mx-auto text-gold" size={44} />
        <p className="mt-3 font-semibold">No friends yet</p>
        <p className="mx-auto mt-1 max-w-xs text-sm text-ink/70">Start a chat — when it clicks, use “Stay in touch” in the ⋮ menu.</p>
        <Link to="/chat" className="btn-primary mt-5">Start chatting</Link>
      </div>

      <div className="card mt-4 flex items-start gap-3 p-5">
        <KeyRound className="mt-0.5 text-ig" />
        <div>
          <h2 className="font-semibold">Recovery code</h2>
          <p className="mt-1 text-sm text-ink/70">Once friends are enabled, you'll get a code to restore your friend list on another device. Only a hash of it is stored on our server, so keep your copy safe — we can't recover it for you.</p>
        </div>
      </div>
    </div>
  );
}
