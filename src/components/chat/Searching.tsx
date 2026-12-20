import { Sunflower } from "../Sunflower";

interface Props {
  waiting: number | null;
  online: number | null;
  slow: boolean;
  onCancel: () => void;
  onRandom?: () => void;
}

export default function Searching({ waiting, online, slow, onCancel, onRandom }: Props) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <div className="relative flex h-44 w-44 items-center justify-center">
        <span className="absolute inset-0 animate-pulseRing rounded-full bg-gold/40" />
        <span className="absolute inset-0 animate-pulseRing rounded-full bg-gold/40 [animation-delay:1s]" />
        <Sunflower spin className="relative h-28 w-28" />
      </div>
      <h2 className="h-display mt-6 text-2xl">Looking for a stranger…</h2>
      <p className="mt-2 max-w-xs text-sm text-ink/70">
        {slow ? "Taking a little while. You can widen the search to anyone available." : "Hang tight — we're finding someone who fits."}
      </p>
      <p className="mt-3 text-xs font-medium text-ink/60">
        {online !== null ? `${online} online` : "Online count unavailable"}
        {waiting !== null ? ` · ${waiting} waiting` : ""}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {slow && onRandom && <button className="btn-primary" onClick={onRandom}>Match with anyone</button>}
        <button className="btn-soft" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
