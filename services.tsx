import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";
import { SERVICES } from "@/data/services";
import { CLINIC } from "@/data/clinic";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Pediatric & Family Dental Services in Bharuch — Little Angels" },
      { name: "description", content: "Full range of pediatric and family dental services in Bharuch — checkups, fillings, sealants, root canals, braces and laughing-gas sedation." },
      { property: "og:title", content: "Dental Services in Bharuch — Little Angels Kid's Dental Care" },
      { property: "og:description", content: "Pediatric checkups, fillings, sealants, root canals, braces & laughing-gas sedation by Dr. Yash Lalwani in Bharuch." },
    ],
  }),
  component: ServicesLayout,
});

function ServicesLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId.includes("/services/$slug"));
  if (isChild) return <Outlet />;
  return (
    <SiteLayout>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${CLINIC.baseUrl}/services/${s.slug}`,
          name: s.title,
        })),
      }} />
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-script text-2xl text-magenta">Our services</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold md:text-6xl">
            Specialist dentistry for kids — and the whole family.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            From a baby's first check-up to teen braces and parents' cleanings — every service in one calm,
            modern Bharuch clinic.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <Link
            key={s.slug}
            to="/services/$slug"
            params={{ slug: s.slug }}
            className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-smooth group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </SiteLayout>
  );
}
