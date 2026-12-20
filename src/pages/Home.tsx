import { Link, useNavigate } from "react-router-dom";
import { Ghost, Heart, MessageCircle, ShieldCheck, Shuffle, Sparkles } from "lucide-react";
import { SunflowerBackdrop } from "../components/Sunflower";
import { isOnboarded } from "../lib/prefs";
import { hasBackend } from "../lib/env";

export default function Home() {
  const nav = useNavigate();
  const start = () => nav(isOnboarded() ? "/chat" : "/start");

  const steps = [
    { icon: Sparkles, title: "Pick your vibe", text: "Meet only verified BUFT students and add a few interests." },
    { icon: Shuffle, title: "Get matched", text: "We pair you with a real person who is online right now." },
    { icon: MessageCircle, title: "Talk freely", text: "Chat in real time. Skip anytime with one tap." },
    { icon: Heart, title: "Stay in touch", text: "If you both click, become anonymous friends." },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-sun">
        <SunflowerBackdrop />
        <div className="relative mx-auto max-w-3xl px-5 pb-20 pt-16 text-center sm:pt-24">
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium shadow-sm">
            <span className={`h-2 w-2 rounded-full ${hasBackend ? "bg-green-500" : "bg-ink/30"}`} />
            {hasBackend ? "Live users online now" : "Online count appears once the server is connected"}
          </p>
          <h1 className="h-display text-5xl sm:text-7xl">BUFT Anonymous</h1>
          <p className="h-display mt-4 text-2xl text-ink/90 sm:text-3xl">A little mystery. A real connection.</p>
          <p className="mx-auto mt-4 max-w-md text-lg text-ink/80">Meet another BUFT student. Share a conversation. Stay anonymous.</p>
          <button onClick={start} className="btn-primary mt-9 !px-10 !py-4 text-lg tracking-wide">START CHATTING</button>
          <p className="mt-4 text-sm text-ink/70">18+ only · BUFT students only</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16" id="how">
        <h2 className="h-display text-center text-3xl">How it works</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="card p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pale"><s.icon size={22} className="text-ig" /></div>
              <p className="mt-4 text-xs font-semibold text-gold">STEP {i + 1}</p>
              <h3 className="mt-1 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-ink/70">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-16">
        <div className="mx-auto grid max-w-5xl gap-4 px-5 md:grid-cols-3">
          <Info icon={ShieldCheck} title="Community guidelines" to="/guidelines" text="Respect others, no harassment, no spam, no sexual or hateful content. Report anything unsafe." />
          <Info icon={Ghost} title="Privacy information" to="/privacy" text="No name, email or phone needed. We are upfront about what little we store, and for how long." />
          <Info icon={Heart} title="About BUFT Anonymous" to="/about" text="A student-friendly place to meet new people, built with care and a sunflower's optimism." />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h2 className="h-display text-3xl">Questions or ideas?</h2>
        <p className="mt-2 text-ink/70">We read everything. Tell us what's working and what isn't.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn-soft">Contact us</Link>
          <Link to="/feedback" className="btn-soft">Send feedback</Link>
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, title, text, to }: { icon: typeof Heart; title: string; text: string; to: string }) {
  return (
    <Link to={to} className="card block p-6 transition hover:-translate-y-1">
      <Icon className="text-ig" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-ink/70">{text}</p>
      <span className="mt-3 inline-block text-sm font-semibold text-ig">Read more →</span>
    </Link>
  );
}
