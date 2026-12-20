import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

function Page({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="h-display text-3xl sm:text-4xl">{title}</h1>
      {intro && <p className="mt-2 text-ink/70">{intro}</p>}
      <div className="mt-6 space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_a]:font-semibold [&_a]:text-ig [&_a]:underline">{children}</div>
    </article>
  );
}

export const Guidelines = () => (
  <Page title="Community Guidelines" intro="A friendly place stays friendly because everyone helps.">
    <ul className="space-y-2">
      <li>You must be 18 or older.</li>
      <li>Be respectful. No harassment, bullying, threats or hate speech.</li>
      <li>No sexual or explicit content, and nothing involving minors.</li>
      <li>No spam, advertising, scams or impersonation.</li>
      <li>Don't share personal details (yours or anyone else's) like phone numbers or addresses.</li>
      <li>Use Report if something feels unsafe. Use Next or Block anytime.</li>
    </ul>
    <p>Breaking these rules may lead to a warning, a temporary ban or a permanent ban. You can appeal a ban.</p>
  </Page>
);

export const Privacy = () => (
  <Page title="Privacy Policy" intro="Plain-language, and honest about the limits. Anonymous to other users does not mean we collect nothing.">
    <h2>What other users see</h2>
    <p>Only your messages. Never your IP address, device, or any identity information.</p>
    <h2>What we store</h2>
    <ul>
      <li><b>Anonymous session</b>: a random ID and token, so we can match you and enforce bans. Kept while active, then removed after a period of inactivity set in Stage 2.</li>
      <li><b>Technical abuse signals</b> (such as a hashed device/network fingerprint and rate-limit counters): used only to stop spam and ban evasion. Stored hashed, not in readable form.</li>
      <li><b>Live chat messages</b>: held only while a conversation is active, and deleted when it ends.</li>
      <li><b>Reports</b>: if you report someone, a small recent slice of that conversation is kept for moderators until the report is resolved.</li>
      <li><b>Friends and recovery code</b>: only if you use them; the code is stored hashed.</li>
    </ul>
    <h2>On your device</h2>
    <p>Your preferences and any chats you choose to save are stored in your browser and auto-delete after 24 hours (saved chats). Anyone with access to your browser may read them.</p>
    <h2>Limits</h2>
    <p>Our hosting providers (Vercel, Supabase) process network data to serve the site. We cannot guarantee absolute anonymity, and other users could screenshot or copy what you say. Don't share sensitive information.</p>
    <p>Questions or deletion requests: <Link to="/contact">Contact us</Link>.</p>
  </Page>
);

export const Terms = () => (
  <Page title="Terms and Conditions" intro="By using BUFT Anonymous you agree to these terms.">
    <ul className="space-y-2">
      <li>You are at least 18 years old.</li>
      <li>You are responsible for what you send. Follow the <Link to="/guidelines">Community Guidelines</Link>.</li>
      <li>Do not attempt to bypass bans, abuse the service, scrape it, or interfere with other users.</li>
      <li>We may remove access at any time to keep the community safe.</li>
      <li>The service is provided as is, without guarantees of availability. We aren't responsible for other users' behaviour.</li>
      <li>BUFT Anonymous is an independent student project and isn't an official service of any university unless stated otherwise.</li>
    </ul>
  </Page>
);

export const About = () => (
  <Page title="About BUFT Anonymous" intro="A little mystery. A real connection.">
    <p>BUFT Anonymous is an exclusive anonymous chat community for BUFT students. Eligible students can meet by chance, talk without pressure and leave whenever they like. Matching is restricted to the BUFT student community, with shared interests used to prioritise compatible conversations.</p>
    <p>We built it to feel warm and modern, with safety tools (reporting, blocking, moderation) from day one.</p>
  </Page>
);

export const Contact = () => (
  <Page title="Contact" intro="Questions, takedown requests, ban appeals, or partnership ideas.">
    <p>Email: <a href="mailto:hello@example.com">hello@example.com</a> <span className="text-sm text-ink/60">(replace with your real address in Contact.tsx before launch)</span></p>
    <p>For quick suggestions, use the <Link to="/feedback">feedback form</Link>.</p>
  </Page>
);

export function Feedback() {
  const [text, setText] = useState("");
  const [kind, setKind] = useState("idea");
  const mailto = `mailto:hello@example.com?subject=${encodeURIComponent("BUFT Anonymous feedback: " + kind)}&body=${encodeURIComponent(text)}`;
  return (
    <Page title="Feedback" intro="Tell us what to improve. Don't include personal information.">
      <select value={kind} onChange={(e) => setKind(e.target.value)} className="w-full rounded-2xl border border-gold/30 bg-white p-3">
        <option value="idea">Idea</option><option value="bug">Bug</option><option value="other">Other</option>
      </select>
      <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 1500))} rows={6} placeholder="Your feedback…" className="w-full rounded-2xl border border-gold/30 bg-white p-3 outline-none focus:ring-4 focus:ring-gold/30" />
      <a href={mailto} className={`btn-primary no-underline ${text.trim() ? "" : "pointer-events-none opacity-50"}`} style={{ color: "#fff" }}>Send via email</a>
      <p className="text-xs text-ink/60">In Stage 5 this will submit straight to our database instead of opening your email app.</p>
    </Page>
  );
}

export const Updates = () => (
  <Page title="What's new" intro="Release notes.">
    <h2>v0.1 — Frontend foundation</h2>
    <ul>
      <li>Sunflower-themed responsive interface, onboarding, chat screen, saved chats and info pages.</li>
      <li>Real-time matchmaking, moderation and friends are coming in the next stages.</li>
    </ul>
  </Page>
);
