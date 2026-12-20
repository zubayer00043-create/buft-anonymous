import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { INTERESTS, MIN_INTERESTS } from "../lib/constants";
import { getSessionId, loadPrefs, savePrefs } from "../lib/prefs";

export default function Onboarding() {
  const nav = useNavigate();
  const [p, setP] = useState(loadPrefs);
  const toggle = (i: string) =>
    setP((s) => ({ ...s, interests: s.interests.includes(i) ? s.interests.filter((x) => x !== i) : [...s.interests, i] }));

  const interestsOk = p.interests.length === 0 || p.interests.length >= MIN_INTERESTS;
  const ready = p.adultConfirmed && p.buftConfirmed && p.agreed && interestsOk;

  const go = () => {
    if (!ready) return;
    getSessionId();
    savePrefs(p);
    nav("/chat");
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:py-12">
      <h1 className="h-display text-3xl">Before we start</h1>
      <p className="mt-1 text-ink/70">This is an exclusive community for BUFT students.</p>

      <div className="card mt-6 space-y-7 p-5 sm:p-7">
        <section>
          <h2 className="font-semibold">1. Age</h2>
          <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-2xl bg-cream p-3 text-sm">
            <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#F77737]" checked={p.adultConfirmed} onChange={(e) => setP({ ...p, adultConfirmed: e.target.checked })} />
            <span>I confirm that I am 18 years old or older.</span>
          </label>
        </section>

        <section>
          <h2 className="font-semibold">2. BUFT student eligibility</h2>
          <div className="mt-2 rounded-2xl border border-gold/30 bg-cream p-4">
            <div className="flex items-center gap-2 font-semibold"><GraduationCap className="text-ig" size={22} /> BUFT students only</div>
            <p className="mt-1 text-sm text-ink/70">Every conversation on BUFT Anonymous is intended to be matched exclusively with another BUFT student. There is no worldwide or public matching pool.</p>
            <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm">
              <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#F77737]" checked={p.buftConfirmed} onChange={(e) => setP({ ...p, buftConfirmed: e.target.checked })} />
              <span>I confirm that I am a current BUFT student.</span>
            </label>
          </div>
          <p className="mt-2 text-xs text-ink/60">Note: this checkbox is a temporary frontend confirmation. Institutional email verification must be connected before public launch.</p>
        </section>

        <section>
          <h2 className="font-semibold">3. Interests <span className="text-sm font-normal text-ink/60">(optional)</span></h2>
          <p className="text-xs text-ink/60">Pick at least {MIN_INTERESTS} to prioritise people who share them, or skip for fully random.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <button key={i} type="button" onClick={() => toggle(i)} className={`chip ${p.interests.includes(i) ? "chip-on" : ""}`} aria-pressed={p.interests.includes(i)}>{i}</button>
            ))}
          </div>
          {!interestsOk && <p className="mt-2 text-sm text-red-600">Choose at least {MIN_INTERESTS} interests, or clear your selection.</p>}
        </section>

        <section>
          <h2 className="font-semibold">4. Agreement</h2>
          <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-2xl bg-cream p-3 text-sm">
            <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#F77737]" checked={p.agreed} onChange={(e) => setP({ ...p, agreed: e.target.checked })} />
            <span>I agree to the <Link to="/guidelines" target="_blank" className="font-semibold underline">Community Guidelines</Link>, <Link to="/privacy" target="_blank" className="font-semibold underline">Privacy Policy</Link> and <Link to="/terms" target="_blank" className="font-semibold underline">Terms</Link>.</span>
          </label>
        </section>

        <button className="btn-primary w-full !py-4 text-lg" disabled={!ready} onClick={go}>Find a stranger</button>
      </div>
    </div>
  );
}
