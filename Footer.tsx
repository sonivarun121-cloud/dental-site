import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logo from "@/assets/logo.webp";
import { CLINIC } from "@/data/clinic";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <img src={logo} alt={CLINIC.name} className="h-14 w-auto" />
          <p className="mt-4 text-sm text-muted-foreground">
            Bharuch's trusted pediatric & family dental clinic, led by {CLINIC.doctor}.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground">Visit</h4>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{CLINIC.address.street}, {CLINIC.address.landmark}, {CLINIC.address.city}, {CLINIC.address.state} {CLINIC.address.postal}</span>
          </p>
          <a href={`tel:${CLINIC.phone}`} className="mt-3 flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <Phone className="h-4 w-4 text-primary" /> {CLINIC.phoneDisplay}
          </a>
          <a href={`mailto:${CLINIC.email}`} className="mt-2 flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <Mail className="h-4 w-4 text-primary" /> {CLINIC.email}
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground">Hours</h4>
          {CLINIC.hours.map((h) => (
            <p key={h.d} className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span><span className="font-medium text-foreground">{h.d}:</span> {h.t}</span>
            </p>
          ))}
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/about" className="text-muted-foreground hover:text-primary">About Dr. Yash</Link></li>
            <li><Link to="/services" className="text-muted-foreground hover:text-primary">All Services</Link></li>
            <li><Link to="/laughing-gas" className="text-muted-foreground hover:text-primary">Laughing Gas Sedation</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-primary">Book Appointment</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {CLINIC.name}. All rights reserved. · Bharuch, Gujarat
      </div>
    </footer>
  );
}
