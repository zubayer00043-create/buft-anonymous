import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Users, Bookmark } from "lucide-react";
import { Sunflower } from "./Sunflower";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2">
      <Sunflower className={size === "lg" ? "h-10 w-10" : "h-8 w-8"} />
      <span className="h-display text-lg sm:text-xl">BUFT Anonymous</span>
    </Link>
  );
}

function Header() {
  const link = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition ${isActive ? "bg-ink/10" : "hover:bg-ink/5"}`;
  return (
    <header className="sticky top-0 z-20 bg-sun/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="flex items-center gap-1">
          <NavLink to="/friends" className={link}><Users size={16} /><span className="hidden sm:inline">Friends</span></NavLink>
          <NavLink to="/saved" className={link}><Bookmark size={16} /><span className="hidden sm:inline">Saved</span></NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const links: [string, string][] = [
    ["/guidelines", "Guidelines"], ["/privacy", "Privacy"], ["/terms", "Terms"], ["/about", "About"],
    ["/contact", "Contact"], ["/feedback", "Feedback"], ["/updates", "What's new"],
  ];
  return (
    <footer className="border-t border-gold/30 bg-cream">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-ink/70">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(([to, label]) => <Link key={to} to={to} className="hover:text-ink hover:underline">{label}</Link>)}
        </div>
        <p className="mt-4">© {new Date().getFullYear()} BUFT Anonymous. 18+ only. Be kind — real people are on the other side.</p>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}
