import { useState } from "react";
import { X } from "lucide-react";
import { REPORT_CATEGORIES, type ReportCategory } from "../../lib/constants";

interface Props {
  onClose: () => void;
  onSubmit: (category: ReportCategory, details: string) => void;
}

export default function ReportModal({ onClose, onSubmit }: Props) {
  const [category, setCategory] = useState<ReportCategory | null>(null);
  const [details, setDetails] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Report stranger">
      <div className="card animate-pop w-full max-w-md rounded-b-none p-5 sm:rounded-b-3xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="h-display text-xl">Report this stranger</h2>
            <p className="mt-1 text-sm text-ink/70">The chat will end. Your identity is never shown to them.</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-ink/5" aria-label="Close"><X size={18} /></button>
        </div>
        <div className="mt-4 space-y-2">
          {REPORT_CATEGORIES.map((c) => (
            <label key={c.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition ${category === c.id ? "border-ig bg-ig/10" : "border-gold/30 hover:bg-pale/50"}`}>
              <input type="radio" name="report" className="accent-[#F77737]" checked={category === c.id} onChange={() => setCategory(c.id)} />
              {c.label}
            </label>
          ))}
        </div>
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value.slice(0, 500))}
          placeholder="Optional details (max 500 characters)"
          rows={3}
          className="mt-3 w-full resize-none rounded-2xl border border-gold/30 bg-cream p-3 text-sm outline-none focus:ring-4 focus:ring-gold/30"
        />
        <div className="mt-4 flex gap-2">
          <button className="btn-ghost flex-1" onClick={onClose}>Cancel</button>
          <button className="btn-primary flex-1" disabled={!category} onClick={() => category && onSubmit(category, details.trim())}>Submit report</button>
        </div>
      </div>
    </div>
  );
}
