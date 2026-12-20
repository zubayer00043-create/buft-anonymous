import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Sunflower } from "./Sunflower";

interface Props {
  title: string;
  message: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
}

/** Shared screen for errors, connection recovery and empty states. */
export default function StatusScreen({ title, message, icon, actions }: Props) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      {icon ?? <Sunflower className="h-20 w-20 opacity-80" />}
      <h1 className="h-display mt-5 text-2xl sm:text-3xl">{title}</h1>
      <div className="mt-2 max-w-md text-ink/70">{message}</div>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {actions ?? <Link to="/" className="btn-primary">Back to home</Link>}
      </div>
    </div>
  );
}
