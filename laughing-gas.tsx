import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check, ShieldCheck, Clock, Smile, Sparkles, AlertTriangle, HeartPulse,
  Activity, Coffee, Phone, MessageCircle, ArrowRight, Wind,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";
import { SedationRequestForm } from "@/components/site/SedationRequestForm";
import { CLINIC, waUrl } from "@/data/clinic";
import gas from "@/assets/clinic/laughing-gas-machine.jpg";
import sedation from "@/assets/clinic/sedation-treatment.jpg";

const TITLE = "Laughing Gas Sedation for Kids in Bharuch | Painless Dentistry";
const DESCRIPTION =
  "Safe nitrous oxide (laughing gas) sedation for anxious children in Bharuch. Painless, awake-and-calm pediatric dentistry by Dr. Yash Lalwani at Little Angels Kid's Dental Care.";
const URL = `${CLINIC.baseUrl}/laughing-gas`;
const OG_IMAGE = `${CLINIC.baseUrl}${sedation}`;

const FAQS = [
  { q: "Is laughing gas safe for my child?", a: "Yes. Nitrous oxide is the most-studied sedation in dentistry — used safely on children for over 100 years and recommended by the American Academy of Pediatric Dentistry (AAPD)." },
  { q: "Will my child be unconscious?", a: "No. Your child stays fully awake and responsive. They simply feel relaxed, light and giggly. They can talk, hear and follow instructions throughout." },
  { q: "How quickly does it wear off?", a: "We give pure oxygen for 5 minutes at the end. Within 10 minutes your child is fully alert — they can return to school or play the same day." },
  { q: "Are there any side effects?", a: "Very rarely a child may feel slightly nauseous if they ate a heavy meal beforehand. We recommend a light meal 2 hours before the visit and skip fizzy drinks that morning." },
  { q: "Who can have laughing gas?", a: "Most healthy children above 3 years. We screen every child first — kids with certain ear, nose, sinus, asthma or breathing conditions may not be ideal candidates." },
  { q: "Will it knock my child out or make them sleep?", a: "No. Laughing gas is conscious sedation — your child stays awake. For deeper sedation we offer separate options after a detailed consultation." },
  { q: "Can the parent stay in the room?", a: "Yes. One parent is welcome to stay throughout the visit. Many anxious children settle faster with a parent nearby." },
  { q: "How much does it cost?", a: "Laughing gas adds a small per-visit fee on top of the treatment. We share the exact cost transparently after the consultation, with no hidden charges." },
];

export const Route = createFileRoute("/laughing-gas")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "laughing gas dentist Bharuch, nitrous oxide sedation kids, painless pediatric dentistry, anxiety free dental treatment, conscious sedation dentistry, Dr Yash Lalwani, kids dentist Bharuch" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: CLINIC.doctor },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:site_name", content: CLINIC.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: LaughingGas,
});

function LaughingGas() {
  const waLink = waUrl("Hi! I'd like to know more about laughing-gas sedation for my child at Little Angels.");

  return (
    <SiteLayout>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "MedicalProcedure",
        name: "Nitrous Oxide (Laughing Gas) Sedation Dentistry",
        alternateName: ["Laughing Gas Sedation", "Nitrous Oxide Sedation", "Conscious Sedation Dentistry"],
        description: DESCRIPTION,
        url: URL,
        bodyLocation: "Mouth",
        howPerformed: "Inhaled mixture of nitrous oxide and oxygen via a small nasal mask while the child sits awake in the dental chair.",
        followup: "Pure oxygen for 5 minutes after the procedure; child is fully alert within 10 minutes and can return to school or play the same day.",
        preparation: "Light meal 2 hours before the appointment. Comfortable clothing. No fizzy drinks the morning of the visit.",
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
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: CLINIC.baseUrl },
          { "@type": "ListItem", position: 2, name: "Laughing Gas Sedation", item: URL },
        ],
      }} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-deep text-deep-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.55_0.18_350/0.35),transparent_60%)]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.72_0.13_230/0.25),transparent_60%)]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div className="animate-fade-up">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-deep-foreground/70">
              <Link to="/" className="hover:text-gold">Home</Link>
              <span className="mx-2">/</span>
              <span>Laughing Gas Sedation</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium backdrop-blur">
              <Wind className="h-3.5 w-3.5 text-gold" /> Conscious sedation · 100% awake
            </span>
            <p className="mt-5 font-script text-3xl text-gold">Bye-bye dental fear</p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Laughing-gas sedation<br />for kids — in Bharuch.
            </h1>
            <p className="mt-5 max-w-xl text-base text-deep-foreground/85 md:text-lg">
              The world's safest dental sedation, now at Little Angels. Your child stays awake & responsive
              while feeling completely calm. Long treatments finish in a single, stress-free visit.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white shadow-soft hover:scale-[1.03] transition-smooth">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-deep hover:scale-[1.03] transition-smooth">
                Book a sedation visit <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold backdrop-blur hover:bg-white/10">
                <Phone className="h-4 w-4" /> Call now
              </a>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div><dt className="text-[10px] uppercase tracking-wider text-deep-foreground/60">Recovery</dt><dd className="mt-1 font-display text-xl font-semibold">5 min</dd></div>
              <div><dt className="text-[10px] uppercase tracking-wider text-deep-foreground/60">From age</dt><dd className="mt-1 font-display text-xl font-semibold">3 yrs</dd></div>
              <div><dt className="text-[10px] uppercase tracking-wider text-deep-foreground/60">Used safely</dt><dd className="mt-1 font-display text-xl font-semibold">100+ yrs</dd></div>
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-gold/30 to-magenta/30 blur-2xl" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-deep">
              <img src={sedation} alt="Child receiving laughing gas sedation at Little Angels" className="h-full w-full object-cover" loading="eager" fetchPriority="high" width={911} height={1138} />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="max-w-3xl">
          <p className="font-script text-2xl text-magenta">Why parents love it</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-deep md:text-5xl">Calm dentistry, without compromise.</h2>
          <p className="mt-4 text-muted-foreground">
            Nitrous oxide is the gold standard for anxious children. Here's what makes it so effective.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: ShieldCheck, t: "100% safe", d: "Used in pediatric dentistry for 100+ years. Recommended by the AAPD." },
            { i: Smile, t: "Awake & calm", d: "Your child stays responsive — just deeply relaxed and giggly." },
            { i: Clock, t: "5-minute recovery", d: "Back to school the same day. No grogginess, no after-effects." },
            { i: Sparkles, t: "Long visits, easy", d: "Multiple procedures in a single sitting — no repeat visits." },
          ].map(({ i: I, t, d }) => (
            <article key={t} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary">
                <I className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-deep">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
            <img src={gas} alt="Nitrous oxide sedation machine at Little Angels Kid's Dental Care" className="h-full w-full object-cover" loading="lazy" width={1200} height={1500} />
          </div>
          <div>
            <p className="font-script text-2xl text-magenta">How it works</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-deep md:text-5xl">
              A sweet-smelling mask. A giggly smile. A finished treatment.
            </h2>
            <ol className="mt-8 space-y-5">
              {[
                ["Pre-check", "We review medical history and explain everything to you and your child."],
                ["Tiny nose mask", "Your child breathes a sweet-smelling mix of nitrous oxide & oxygen."],
                ["Calm treatment", "Within 3–5 minutes they feel light and floaty while we work gently."],
                ["Quick recovery", "Pure oxygen for 5 minutes — fully alert and ready to go home."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep font-semibold text-deep-foreground">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-deep">{t}</h3>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* WHO IT HELPS */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="max-w-3xl">
          <p className="font-script text-2xl text-magenta">Who it's for</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-deep md:text-5xl">When laughing gas helps most</h2>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Anxious or fearful children",
            "Strong gag reflex",
            "Long treatments (multiple fillings, root canals)",
            "Children with special needs",
            "First-ever dental visit going badly",
            "Any child who's ever cried at the dentist",
          ].map((u) => (
            <li key={u} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><span className="text-sm">{u}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* SAFETY */}
      <section className="bg-deep py-16 text-deep-foreground md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-script text-2xl text-gold">Safety first</p>
              <h2 className="mt-2 font-display text-3xl font-semibold md:text-5xl">
                The safety standards we follow.
              </h2>
              <p className="mt-5 max-w-xl text-deep-foreground/85">
                Every sedation visit at Little Angels follows international protocols set by the
                American Academy of Pediatric Dentistry (AAPD) and the Indian Society of Pedodontics.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {[
                { i: HeartPulse, t: "Continuous monitoring", d: "Pulse, oxygen and breathing tracked throughout." },
                { i: ShieldCheck, t: "Calibrated machine", d: "Precise N₂O–O₂ blend with built-in safety cut-offs." },
                { i: Activity, t: "Trained team", d: "Dr. Yash and staff certified in pediatric sedation & BLS." },
                { i: Wind, t: "100% oxygen flush", d: "Pure oxygen for 5 min at end — zero residual gas." },
              ].map(({ i: I, t, d }) => (
                <li key={t} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <I className="h-5 w-5 text-gold" />
                  <p className="mt-3 font-display text-lg font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-deep-foreground/80">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER (PREP + AFTERCARE) */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-7 md:p-9">
            <div className="flex items-center gap-2">
              <Coffee className="h-5 w-5 text-primary" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Before the visit</p>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-deep md:text-3xl">How to prepare your child</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Eat a light, normal meal 2 hours before — not on an empty or full stomach.",
                "Skip fizzy drinks and heavy/oily food the morning of the visit.",
                "Dress them in comfortable, loose clothing.",
                "Tell us about any cold, blocked nose, asthma or recent fever.",
                "Bring a favourite soft toy or comfort item.",
                "Stay relaxed — children pick up on parental anxiety.",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {p}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-secondary/40 p-7 md:p-9">
            <div className="flex items-center gap-2">
              <HeartPulse className="h-5 w-5 text-magenta" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">After the visit</p>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-deep md:text-3xl">Aftercare for parents</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Your child is fully alert within 10 minutes — they can go to school or play.",
                "Wait until any local anaesthesia wears off (~2 hours) before eating to prevent lip/cheek biting.",
                "Start with soft, lukewarm food — dahi-rice, khichdi, smoothies.",
                "Continue normal brushing — gently around any treated tooth.",
                "A short nap is fine but not required; nitrous has no lingering effect.",
                "Call us if anything feels off — we're here on WhatsApp anytime.",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" /> {p}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contraindications */}
        <div className="mt-8 rounded-3xl border border-border bg-card p-7 md:p-9">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-magenta" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">When to tell us</p>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-deep md:text-3xl">Conditions that need extra screening</h2>
          <p className="mt-2 text-sm text-muted-foreground">Please share these in advance — we may suggest an alternative approach for safety.</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Severe asthma or COPD",
              "Recent ear infection or blocked sinuses",
              "Pregnancy (first trimester) — for older patients",
              "Vitamin B12 deficiency",
              "Recent eye surgery",
              "Acute respiratory infection",
            ].map((c) => (
              <li key={c} className="rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto mb-16 grid max-w-7xl items-start gap-10 px-4 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-script text-2xl text-magenta">Quick booking</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-deep md:text-5xl">
              Tell us about your child.
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Share your child's age, the treatment you're considering, and a preferred date.
              We'll reply on WhatsApp with availability and prep instructions.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>• Replies usually within 1 working hour</li>
              <li>• No payment or commitment required</li>
              <li>• Direct chat with Dr. Yash's team</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <SedationRequestForm />
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <p className="font-script text-2xl text-magenta">Parents ask…</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-deep md:text-5xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
                  <h3 className="text-base font-semibold">{f.q}</h3>
                  <span className="text-magenta text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="overflow-hidden rounded-[2.5rem] bg-deep p-8 text-deep-foreground shadow-deep md:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="font-script text-3xl text-gold">Give your child a calm visit</p>
              <h2 className="mt-1 font-display text-3xl font-semibold md:text-5xl">
                Book a laughing-gas sedation appointment.
              </h2>
              <p className="mt-4 max-w-xl text-deep-foreground/85">
                Talk to Dr. Yash directly on WhatsApp — share your concerns, get a quick screening reply
                and pick a slot that suits your family.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
              <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white shadow-soft hover:scale-[1.03] transition-smooth">
                <MessageCircle className="h-4 w-4" /> WhatsApp now
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-deep hover:scale-[1.03] transition-smooth">
                Book online <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold backdrop-blur hover:bg-white/10">
                <Phone className="h-4 w-4" /> {CLINIC.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky mobile WhatsApp CTA */}
      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 left-4 right-4 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-deep md:hidden"
        aria-label="Chat on WhatsApp about laughing gas sedation"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp Dr. Yash about laughing gas
      </a>
    </SiteLayout>
  );
}