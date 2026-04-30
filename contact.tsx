import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";
import { CLINIC, waUrl } from "@/data/clinic";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book Appointment | Little Angels Kid's Dental Care, Bharuch" },
      { name: "description", content: "Book your child's dental appointment at Little Angels Kid's Dental Care, Bharuch. Call +91 99240 56983 or chat on WhatsApp. Open Mon–Sat." },
      { property: "og:title", content: "Contact Little Angels Kid's Dental Care — Bharuch" },
      { property: "og:description", content: "Call, WhatsApp or visit our pediatric & family dental clinic in Bharuch." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: `${CLINIC.name} — Contact`,
        url: `${CLINIC.baseUrl}/contact`,
      }} />
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-script text-2xl text-magenta">Say hello</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold md:text-6xl">Book your child's first visit.</h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            We're in the heart of Bharuch and easy to reach. Call, WhatsApp or just walk in.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:px-8 lg:grid-cols-2">
        <div className="space-y-4">
          <a href={`tel:${CLINIC.phone}`} className="flex items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1">
            <Phone className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Call</p>
              <p className="mt-1 text-xl font-semibold">{CLINIC.phoneDisplay}</p>
              <p className="text-sm text-muted-foreground">Tap to dial — fastest way to book.</p>
            </div>
          </a>
          <a href={waUrl()} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1">
            <MessageCircle className="h-6 w-6 shrink-0 text-whatsapp" />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">WhatsApp</p>
              <p className="mt-1 text-xl font-semibold">Chat with our team</p>
              <p className="text-sm text-muted-foreground">Send a quick message — we usually reply in minutes.</p>
            </div>
          </a>
          <a href={`mailto:${CLINIC.email}`} className="flex items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-card transition-smooth hover:-translate-y-1">
            <Mail className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Email</p>
              <p className="mt-1 text-xl font-semibold">{CLINIC.email}</p>
            </div>
          </a>
          <div className="flex items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-card">
            <MapPin className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Visit</p>
              <p className="mt-1 font-semibold">{CLINIC.address.street}</p>
              <p className="text-sm text-muted-foreground">{CLINIC.address.landmark}, {CLINIC.address.city}, {CLINIC.address.state} {CLINIC.address.postal}</p>
              <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.name + " " + CLINIC.address.city)}`} className="mt-2 inline-flex text-sm font-semibold text-primary hover:underline">Get directions →</a>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-card">
            <Clock className="h-6 w-6 shrink-0 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Hours</p>
              {CLINIC.hours.map((h) => (
                <p key={h.d} className="mt-1 text-sm"><span className="font-semibold">{h.d}:</span> {h.t}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border shadow-card min-h-[400px]">
          <iframe
            title="Little Angels Kid's Dental Care — Bharuch map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(CLINIC.name + " Bharuch Gujarat")}&output=embed`}
            className="h-full min-h-[400px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </SiteLayout>
  );
}
