import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { BRANCHES, CHURCH } from "@/lib/church-data";

export function Footer() {
  return (
    <footer className="bg-royal-deep text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" width={48} height={48} loading="lazy" className="h-12 w-12" />
            <span className="font-display text-lg text-white">{CHURCH.short}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            {CHURCH.name}. {CHURCH.tagline}
          </p>
          <p className="mt-4 text-sm text-gold italic">"{CHURCH.theme2026}"</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/about", label: "About & Leadership" },
              { to: "/sermons", label: "Sermon Library" },
              { to: "/events", label: "2026 Calendar" },
              { to: "/ministries", label: "Ministries" },
              { to: "/giving", label: "Giving" },
              { to: "/pledge", label: "Pledge" },
              { to: "/prayer", label: "Prayer Request" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">Branches</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {BRANCHES.map((b) => (
              <li key={b.slug}>
                <Link
                  to="/branches/$slug"
                  params={{ slug: b.slug }}
                  className="transition-colors hover:text-gold"
                >
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{CHURCH.hq}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${CHURCH.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {CHURCH.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${CHURCH.email}`} className="break-all hover:text-gold">
                {CHURCH.email}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-xs">
            Sunday: 9:30 AM Prayer • 10:00 AM Bible Study • 10:30 AM Main Service
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-6 text-center text-xs sm:px-6">
        © {new Date().getFullYear()} {CHURCH.name}. All rights reserved.
      </div>
    </footer>
  );
}
