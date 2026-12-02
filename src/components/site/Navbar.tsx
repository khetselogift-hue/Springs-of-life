import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/branches", label: "Branches" },
  { to: "/sermons", label: "Sermons" },
  { to: "/events", label: "Events" },
  { to: "/ministries", label: "Ministries" },
  { to: "/giving", label: "Giving" },
  { to: "/pledge", label: "Pledge" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="glass-nav fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6"
      >
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width={44} height={44} className="h-11 w-11 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-base leading-tight font-semibold text-white sm:text-lg">
              Springs of Life
            </span>
            <span className="block truncate text-[10px] tracking-[0.22em] text-gold uppercase">
              Ministries Int.
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-3 py-2 text-sm text-white/80 transition-colors hover:text-gold"
              activeProps={{ className: "!text-gold" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/prayer"
            className="ml-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-royal-deep transition-transform hover:scale-[1.03]"
          >
            Prayer Request
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-full p-2 text-white lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold/20 bg-royal-deep/95 px-4 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {[...LINKS, { to: "/prayer", label: "Prayer Request" } as const].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: l.to === "/" }}
                  className="block border-b border-white/5 py-3 text-white/85"
                  activeProps={{ className: "!text-gold" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
