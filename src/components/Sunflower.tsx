export function Sunflower({ className = "", spin = false }: { className?: string; spin?: boolean }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="-50 -50 100 100" className={`${spin ? "animate-spinSlow" : ""} ${className}`} aria-hidden="true">
      {petals.map((r) => (
        <ellipse key={r} cx="0" cy="-30" rx="7" ry="15" fill={r % 45 === 0 ? "#F5B82E" : "#FFD95A"} transform={`rotate(${r})`} />
      ))}
      <circle r="17" fill="#7A4A1E" />
      <circle r="12" fill="#5B3513" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={Math.cos(i * 2.4) * (2 + i * 0.8)} cy={Math.sin(i * 2.4) * (2 + i * 0.8)} r="1" fill="#A5691F" />
      ))}
    </svg>
  );
}

export function SunflowerBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Sunflower spin className="absolute -right-24 -top-24 h-72 w-72 opacity-40 sm:h-96 sm:w-96" />
      <Sunflower spin className="absolute -bottom-28 -left-24 h-64 w-64 opacity-30" />
    </div>
  );
}
