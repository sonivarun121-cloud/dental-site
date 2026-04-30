import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Heart, Sparkles, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";
import { CLINIC } from "@/data/clinic";
import drYash from "@/assets/clinic/dr-yash-lalwani-pediatric-dentist-bharuch.webp";
import consultation from "@/assets/clinic/consultation.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr. Yash Lalwani | Pediatric Dentist Bharuch — Little Angels" },
      { name: "description", content: "Meet Dr. Yash Lalwani, specialist pediatric dentist in Bharuch. Learn about Little Angels Kid's Dental Care — our mission, philosophy and team." },
      { property: "og:title", content: "About Dr. Yash Lalwani | Little Angels Kid's Dental Care" },
      { property: "og:description", content: "Specialist pediatric dentist in Bharuch with advanced training in behaviour management and laughing-gas sedation." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: CLINIC.doctor,
        jobTitle: "Pediatric Dentist",
        worksFor: { "@type": "Dentist", name: CLINIC.name },
        address: { "@type": "PostalAddress", addressLocality: "Bharuch", addressRegion: "Gujarat", addressCountry: "IN" },
      }} />

      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-script text-2xl text-magenta">Our story</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold md:text-6xl">A clinic built around children — not the other way around.</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {CLINIC.name} was founded with one promise: every child should leave the dentist with a smile,
            not a story of fear. Today we're proud to be Bharuch's most-loved pediatric & family dental clinic.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-8 lg:grid-cols-2">
        <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-glow">
          <img src={drYash} alt={CLINIC.doctor} className="h-full w-full object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-semibold md:text-4xl">{CLINIC.doctor}</h2>
          <p className="mt-1 text-sm font-medium text-primary">{CLINIC.doctorTitle}</p>
          <p className="mt-5 text-muted-foreground">
            Dr. Yash completed his MDS in Pediatric & Preventive Dentistry and went on to train in advanced
            behaviour-guidance techniques and nitrous-oxide (laughing-gas) sedation. He believes a child's
            first dental visit shapes a lifetime relationship with oral health — and he treats every visit
            with that responsibility.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { i: Award, t: "MDS Pediatric Dentistry", d: "Specialist degree in children's dentistry." },
              { i: ShieldCheck, t: "Sedation certified", d: "Trained in safe nitrous-oxide sedation." },
              { i: Heart, t: "Behaviour expert", d: "Tell-Show-Do approach for fearful kids." },
              { i: Sparkles, t: "Family dentistry", d: "Full-service care for parents too." },
            ].map(({ i: I, t, d }) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-4">
                <I className="h-5 w-5 text-primary" />
                <p className="mt-2 font-semibold">{t}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:px-8 lg:grid-cols-2">
          <div>
            <p className="font-script text-2xl text-magenta">Our philosophy</p>
            <h2 className="mt-1 text-3xl font-semibold md:text-5xl">Calm, modern, fearless dentistry.</h2>
            <ul className="mt-6 space-y-4">
              {[
                ["Child-first design", "From the play zone to the cartoon-printed ceiling — every detail is for kids."],
                ["Honest treatment plans", "We never recommend what your child doesn't need. Period."],
                ["Pain-free, always", "Topical numbing, painless injections and sedation when needed."],
                ["Hospital-grade sterilisation", "Class-B autoclaves and single-use disposables."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-border bg-card p-5">
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
            <img src={consultation} alt="Dr. Yash Lalwani with a young patient" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center md:px-8">
        <h2 className="text-3xl font-semibold md:text-4xl">Ready to meet us?</h2>
        <p className="mt-3 text-muted-foreground">First visits are warm, gentle and just a friendly chat with a dental tour.</p>
        <Link to="/contact" className="mt-8 inline-flex rounded-full bg-gradient-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft">
          Book your child's first visit
        </Link>
      </section>
    </SiteLayout>
  );
}
