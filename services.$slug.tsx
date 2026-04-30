import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, ArrowRight, Download, Clock, Users, AlertTriangle, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";
import { SERVICES, type Service } from "@/data/services";
import { CLINIC, waUrl } from "@/data/clinic";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData, params }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: "Service not found" }] };
    const url = `${CLINIC.baseUrl}/services/${params.slug}`;
    return {
      meta: [
        { title: s.metaTitle },
        { name: "description", content: s.metaDescription },
        { name: "keywords", content: (s.keywords ?? []).join(", ") },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { name: "author", content: CLINIC.doctor },
        { property: "og:title", content: s.metaTitle },
        { property: "og:description", content: s.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: `${CLINIC.baseUrl}${s.image}` },
        { property: "og:site_name", content: CLINIC.name },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: s.metaTitle },
        { name: "twitter:description", content: s.metaDescription },
        { name: "twitter:image", content: `${CLINIC.baseUrl}${s.image}` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ServiceDetail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-4xl font-semibold">Service not found</h1>
        <Link to="/services" className="mt-6 inline-flex text-primary underline">Back to services</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">{error.message}</p>
      </div>
    </SiteLayout>
  ),
});

async function downloadCareTips(s: Service) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const M = 48;
  let y = M;

  doc.setFillColor(13, 78, 92);
  doc.rect(0, 0, W, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(CLINIC.name, M, 40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`${CLINIC.tagline} · ${CLINIC.phoneDisplay}`, M, 62);

  y = 130;
  doc.setTextColor(20, 20, 20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(`${s.title} — Care Tips`, M, y);
  y += 24;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  const intro = doc.splitTextToSize(s.description, W - M * 2);
  doc.text(intro, M, y);
  y += intro.length * 14 + 12;

  const section = (title: string) => {
    if (y > 720) { doc.addPage(); y = M; }
    doc.setTextColor(13, 78, 92);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(title, M, y);
    y += 18;
    doc.setTextColor(40, 40, 40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
  };

  if (s.careTips?.length) {
    section("At-Home Care Tips");
    s.careTips.forEach((t, i) => {
      if (y > 760) { doc.addPage(); y = M; }
      doc.setFont("helvetica", "bold");
      doc.text(`${i + 1}. ${t.title}`, M, y);
      y += 14;
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(t.tip, W - M * 2 - 16);
      doc.text(lines, M + 16, y);
      y += lines.length * 14 + 8;
    });
    y += 8;
  }

  if (s.warningSigns?.length) {
    section("When to Call Us");
    s.warningSigns.forEach((w) => {
      if (y > 760) { doc.addPage(); y = M; }
      doc.text(`• ${w}`, M, y);
      y += 16;
    });
    y += 8;
  }

  section("Frequently Asked");
  s.faqs.forEach((f) => {
    if (y > 730) { doc.addPage(); y = M; }
    doc.setFont("helvetica", "bold");
    const q = doc.splitTextToSize(`Q. ${f.q}`, W - M * 2);
    doc.text(q, M, y);
    y += q.length * 14;
    doc.setFont("helvetica", "normal");
    const a = doc.splitTextToSize(f.a, W - M * 2);
    doc.text(a, M, y);
    y += a.length * 14 + 10;
  });

  if (y > 720) { doc.addPage(); y = M; }
  doc.setDrawColor(220, 220, 220);
  doc.line(M, y, W - M, y);
  y += 20;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 78, 92);
  doc.text("Book an appointment", M, y);
  y += 16;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60, 60, 60);
  doc.setFontSize(10);
  doc.text(`${CLINIC.address.street}, ${CLINIC.address.city} ${CLINIC.address.postal}`, M, y);
  y += 14;
  doc.text(`Phone: ${CLINIC.phoneDisplay} · Email: ${CLINIC.email}`, M, y);

  doc.save(`${s.slug}-care-tips.pdf`);
}

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const s: Service = service;
  const url = `${CLINIC.baseUrl}/services/${s.slug}`;

  return (
    <SiteLayout>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "MedicalProcedure",
        name: s.title,
        description: s.metaDescription,
        url,
        howPerformed: s.process.map((p) => `${p.step}: ${p.detail}`).join(" "),
        bodyLocation: "Mouth",
        procedureType: "https://schema.org/TherapeuticProcedure",
        provider: {
          "@type": "Dentist",
          name: CLINIC.name,
          url: CLINIC.baseUrl,
          telephone: CLINIC.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: CLINIC.address.street,
            addressLocality: CLINIC.address.city,
            addressRegion: CLINIC.address.state,
            postalCode: CLINIC.address.postal,
            addressCountry: CLINIC.address.country,
          },
        },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: CLINIC.baseUrl },
          { "@type": "ListItem", position: 2, name: "Services", item: `${CLINIC.baseUrl}/services` },
          { "@type": "ListItem", position: 3, name: s.title, item: url },
        ],
      }} />

      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-primary">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{s.title}</span>
          </nav>
          <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="font-script text-2xl text-magenta">{s.short}</p>
              <h1 className="mt-2 text-4xl font-semibold md:text-5xl">{s.title} in Bharuch</h1>
              <p className="mt-5 text-muted-foreground">{s.description}</p>
              <dl className="mt-6 flex flex-wrap gap-4 text-sm">
                {s.ageGroup && (
                  <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
                    <Users className="h-4 w-4 text-primary" />
                    <dt className="sr-only">Age group</dt>
                    <dd><span className="text-muted-foreground">Ages</span> <strong>{s.ageGroup}</strong></dd>
                  </div>
                )}
                {s.duration && (
                  <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <dt className="sr-only">Duration</dt>
                    <dd><span className="text-muted-foreground">Visit</span> <strong>{s.duration}</strong></dd>
                  </div>
                )}
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft">Book consultation</Link>
                <button onClick={() => downloadCareTips(s)} className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-secondary">
                  <Download className="h-4 w-4" /> Download care tips PDF
                </button>
                <a href={waUrl(`Hi! I'd like to know more about ${s.title} at Little Angels.`)} target="_blank" rel="noreferrer" className="rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-secondary">WhatsApp us</a>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-glow">
              <img src={s.image} alt={`${s.title} at ${CLINIC.name}, Bharuch`} className="h-full w-full object-cover" loading="eager" width={1200} height={900} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold md:text-3xl">Why families across Bharuch choose us for {s.title.toLowerCase()}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.benefits.map((b: string) => (
                <li key={b} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm">{b}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-14 text-2xl font-semibold md:text-3xl">What to expect at your visit</h2>
            <ol className="mt-6 space-y-4">
              {s.process.map((p: { step: string; detail: string }, i: number) => (
                <li key={p.step} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-primary font-semibold text-primary-foreground">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{p.step}</h3>
                    <p className="text-sm text-muted-foreground">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {s.careTips?.length ? (
              <>
                <h2 className="mt-14 flex items-center gap-2 text-2xl font-semibold md:text-3xl">
                  <Sparkles className="h-6 w-6 text-magenta" /> At-home care tips
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">Doctor-approved tips you can start today.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {s.careTips.map((t) => (
                    <article key={t.title} className="rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/40 p-5">
                      <h3 className="font-semibold text-primary">{t.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{t.tip}</p>
                    </article>
                  ))}
                </div>
                <button onClick={() => downloadCareTips(s)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 text-sm font-semibold text-white hover:opacity-90">
                  <Download className="h-4 w-4" /> Download full care guide (PDF)
                </button>
              </>
            ) : null}

            {s.warningSigns?.length ? (
              <>
                <h2 className="mt-14 flex items-center gap-2 text-2xl font-semibold md:text-3xl">
                  <AlertTriangle className="h-6 w-6 text-magenta" /> When to call us
                </h2>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {s.warningSigns.map((w) => (
                    <li key={w} className="rounded-xl border border-border bg-card px-4 py-3 text-sm">{w}</li>
                  ))}
                </ul>
              </>
            ) : null}

            <h2 className="mt-14 text-2xl font-semibold md:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {s.faqs.map((f: { q: string; a: string }) => (
                <details key={f.q} className="group rounded-2xl border border-border bg-card p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between font-semibold">
                    <h3 className="text-base font-semibold">{f.q}</h3>
                    <span className="text-primary transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-gradient-primary p-6 text-primary-foreground shadow-soft">
              <p className="font-script text-2xl">Ready to book?</p>
              <h3 className="mt-1 text-xl font-semibold">Visit Little Angels</h3>
              <p className="mt-2 text-sm text-primary-foreground/90">{CLINIC.address.street}, {CLINIC.address.city}</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary">
                Book now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Free download</p>
              <h3 className="mt-2 font-semibold">{s.title} care tips</h3>
              <p className="mt-2 text-sm text-muted-foreground">A printable PDF guide with brushing, diet, and follow-up advice from Dr. Yash Lalwani.</p>
              <button onClick={() => downloadCareTips(s)} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground">
                <Download className="h-4 w-4" /> Download PDF
              </button>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Other services</p>
              <ul className="mt-3 space-y-2 text-sm">
                {SERVICES.filter((x) => x.slug !== s.slug).slice(0, 5).map((x) => (
                  <li key={x.slug}>
                    <Link to="/services/$slug" params={{ slug: x.slug }} className="hover:text-primary">{x.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}