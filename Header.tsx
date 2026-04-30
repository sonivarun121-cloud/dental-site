import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MapPin, Mail, Clock } from "lucide-react";
import logo from "@/assets/logo.webp";
import { CLINIC } from "@/data/clinic";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/laughing-gas", label: "Laughing Gas" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40">
      {/* Top utility bar */}
      <div className="hidden bg-foreground text-background lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 text-xs md:px-8">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-gold" />{CLINIC.address.street}, {CLINIC.address.city}</span>
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-gold" />{CLINIC.email}</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-gold" />Mon–Sat · 10 AM – 9 PM</span>
            <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center gap-1.5 hover:text-gold"><Phone className="h-3.5 w-3.5 text-gold" />{CLINIC.phoneDisplay}</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-border/60 bg-background/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <Link to="/" className="flex items-center gap-2" aria-label={CLINIC.name}>
            <img src={logo} alt={`${CLINIC.name} logo`} className="h-11 w-auto md:h-14" width={200} height={76} />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-smooth hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "rounded-full px-4 py-2 text-sm font-semibold text-primary bg-secondary" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-smooth hover:scale-[1.03]">
              Book Visit <span className="text-gold">→</span>
            </Link>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-border bg-background lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3" aria-label="Mobile">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-base font-medium hover:bg-secondary"
                  activeProps={{ className: "rounded-lg px-4 py-3 text-base font-semibold text-primary bg-secondary" }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  {n.label}
                </Link>
              ))}
              <a href={`tel:${CLINIC.phone}`} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-medium">
                <Phone className="h-4 w-4" /> {CLINIC.phoneDisplay}
              </a>
              <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-gradient-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground">
                Book Visit
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
