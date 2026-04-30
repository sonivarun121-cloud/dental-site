import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Check, ShieldCheck, HeartHandshake, Sparkles, Phone, MapPin, Clock,
  Star, GraduationCap, Stethoscope, Award, Quote, Wind, MessageCircle,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";
import { Testimonials } from "@/components/site/Testimonials";
import { PremiumIntro } from "@/components/site/PremiumIntro";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CLINIC, waUrl } from "@/data/clinic";
import { SERVICES } from "@/data/services";
import drYash from "@/assets/clinic/dr-yash-lalwani-pediatric-dentist-bharuch.webp";
import calmKid from "@/assets/clinic/calm-kid.jpg";
import sedation from "@/assets/clinic/sedation-treatment.jpg";
import cavityBefore from "@/assets/before-after/cavity-before.webp";
import cavityAfter from "@/assets/before-after/cavity-after.webp";
import bracesBefore from "@/assets/before-after/braces-before.webp";
import bracesAfter from "@/assets/before-after/braces-after.webp";
import cleaningBefore from "@/assets/before-after/cleaning-before.webp";
import cleaningAfter from "@/assets/before-after/cleaning-after.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pediatric Dentist in Bharuch | Little Angels Kid's Dental Care" },
      { name: "description", content: "Bharuch's premium pediatric & family dental clinic. Painless treatment, laughing-gas sedation, braces & family dentistry by Dr. Yash Lalwani. ★ 5.0 rated." },
      { property: "og:title", content: "Pediatric Dentist in Bharuch | Little Angels Kid's Dental Care" },
      { property: "og:description", content: "Painless pediatric dentistry, laughing gas sedation and family dental care in Bharuch by Dr. Yash Lalwani." },
    ],
  }),
  component: Index,
});

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
} as const;

function Index() {
  return (
    <SiteLayout>
      <PremiumIntro />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: CLINIC.name, url: CLINIC.baseUrl }} />

      {/* HERO — Trust-first hook for parents */}
      <section className="relative overflow-hidden bg-cream">
        <div className="absolute inset-0 bg-grain opacity-60" aria-hidden />
        <div className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-sky/20 blur-3xl" aria-hidden />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/40 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: trust hook */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium backdrop-blur">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                Trusted by 5,000+ Bharuch families · Rated 5.0
              </span>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-deep md:text-6xl lg:text-7xl">
                No tears. No fear.<br />
                <span className="italic text-primary">Just</span> happy little smiles.
              </h1>

              <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
                Bharuch's most-loved pediatric & family dental clinic — where anxious children
                walk in nervous and skip out smiling. Painless treatment, laughing-gas sedation,
                and a team that treats your child like our own.
              </p>

              {/* Trust pillars */}
              <ul className="mt-7 grid max-w-xl gap-2.5 sm:grid-cols-2">
                {[
                  "Painless first-visit promise",
                  "Specialist pediatric dentist (MDS)",
                  "Laughing-gas sedation available",
                  "Calm, child-friendly clinic",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm text-deep">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-deep px-7 py-3.5 text-sm font-semibold text-deep-foreground shadow-soft hover:opacity-95">
                  Book your child's first visit <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={waUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white shadow-soft hover:scale-[1.02] transition-smooth">
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
                <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-semibold hover:bg-secondary">
                  <Phone className="h-4 w-4" /> {CLINIC.phoneDisplay}
                </a>
              </div>

              {/* Social proof strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-6 max-w-xl">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <span className="h-8 w-8 rounded-full border-2 border-cream bg-accent" />
                    <span className="h-8 w-8 rounded-full border-2 border-cream bg-sky/60" />
                    <span className="h-8 w-8 rounded-full border-2 border-cream bg-gold/70" />
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-cream bg-deep text-[10px] font-bold text-deep-foreground">5K+</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Happy families<br />in Bharuch</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}
                  </div>
                  <p className="text-xs text-muted-foreground">5.0 on Google<br />200+ reviews</p>
                </div>
              </div>
            </div>

            {/* Right: happy child + trust badges */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky/30 to-accent/30 blur-2xl" aria-hidden />
                <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-deep">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={calmKid}
                      alt="Happy child smiling after a painless dental visit at Little Angels Bharuch"
                      className="h-full w-full object-cover"
                      width={896} height={1195}
                      fetchPriority="high"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border p-5">
                    <div>
                      <p className="font-display text-base font-semibold text-deep">"He actually wants to come back."</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">— Priya M., parent of Aarav (6)</p>
                    </div>
                    <div className="flex shrink-0">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />)}
                    </div>
                  </div>
                </div>

                {/* Floating trust badges */}
                <div className="absolute -left-6 top-10 hidden rounded-2xl border border-border bg-card p-3 shadow-card md:flex md:items-center md:gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent">
                    <ShieldCheck className="h-4 w-4 text-magenta" />
                  </div>
                  <div className="pr-1">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Painless</p>
                    <p className="text-sm font-semibold">Promise</p>
                  </div>
                </div>
                <div className="absolute -right-6 bottom-24 hidden rounded-2xl border border-border bg-card p-3 shadow-card md:flex md:items-center md:gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
                    <Award className="h-4 w-4 text-primary" />
                  </div>
                  <div className="pr-1">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Specialist</p>
                    <p className="text-sm font-semibold">MDS Pedo</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROMISE STRIP */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden bg-border px-0 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: ShieldCheck, t: "Painless first", d: "Tell-Show-Do approach" },
            { i: Sparkles, t: "Modern equipment", d: "Digital X-ray & sedation" },
            { i: HeartHandshake, t: "Family-friendly", d: "Care for every age" },
            { i: Stethoscope, t: "Specialist trained", d: "MDS Pediatric Dentistry" },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="flex items-center gap-4 bg-card p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-display text-base font-semibold text-deep">{t}</p>
                <p className="text-xs text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MEET DR. YASH — full section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-deep">
                  <img src={drYash} alt={`Dr. Yash Lalwani treating a young patient`} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="absolute -bottom-6 -right-6 hidden w-48 overflow-hidden rounded-3xl border-4 border-background shadow-card sm:block">
                  <img src={calmKid} alt="Happy child after a dental visit" className="aspect-square w-full object-cover" loading="lazy" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-script text-2xl text-magenta">Meet your dentist</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Pediatric Specialist · Bharuch</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-deep md:text-5xl">
                A calm chair, a kind voice,<br />and a plan made for your child.
              </h2>
              <p className="mt-5 max-w-2xl text-muted-foreground">
                Dr. Yash Lalwani has dedicated his career to making dental visits something children
                actually look forward to. With advanced training in behaviour management and nitrous-oxide
                sedation, even the most anxious little patient leaves with a smile.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { i: GraduationCap, t: "BDS, MDS — Pediatric & Preventive Dentistry" },
                  { i: ShieldCheck, t: "Certified in nitrous-oxide sedation" },
                  { i: HeartHandshake, t: "Behaviour-management specialist" },
                  { i: Award, t: "5,000+ children & families treated" },
                ].map(({ i: Icon, t }) => (
                  <div key={t} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm">{t}</p>
                  </div>
                ))}
              </div>

              <figure className="mt-8 rounded-3xl border border-border bg-secondary/40 p-6">
                <Quote className="h-6 w-6 text-magenta" />
                <blockquote className="mt-3 font-display text-lg italic text-deep md:text-xl">
                  "We don't treat teeth — we treat little people. Every visit starts with trust,
                  not the chair."
                </blockquote>
                <figcaption className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">
                  — Dr. Yash Lalwani
                </figcaption>
              </figure>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 text-sm font-semibold text-deep-foreground hover:opacity-95">
                  About the clinic <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={waUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES — compact, structured */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-script text-xl text-magenta">Our care</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Pediatric & Family Services</p>
              <h2 className="mt-2 max-w-2xl font-display text-2xl font-semibold text-deep md:text-4xl">
                Specialist care for every stage of childhood.
              </h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold transition-smooth hover:bg-secondary">
              All services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((s, i) => (
              <motion.div key={s.slug} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} transition={{ delay: i * 0.05 }}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group block overflow-hidden rounded-2xl border border-border bg-card transition-smooth hover:-translate-y-1 hover:shadow-card">
                  <div className="relative aspect-[16/10] overflow-hidden bg-secondary/40">
                    <img
                      src={s.thumb}
                      alt={s.title}
                      loading="lazy"
                      decoding="async"
                      width={640}
                      height={400}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-card/90 px-2.5 py-0.5 text-[10px] font-semibold text-primary backdrop-blur">0{i + 1}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-semibold leading-tight text-deep">{s.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{s.short}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LAUGHING GAS — embedded hero from /laughing-gas */}
      <section className="relative overflow-hidden bg-deep text-deep-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.55_0.18_350/0.35),transparent_60%)]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.72_0.13_230/0.25),transparent_60%)]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium backdrop-blur">
              <Wind className="h-3.5 w-3.5 text-gold" /> Conscious sedation · 100% awake
            </span>
            <p className="mt-5 font-script text-3xl text-gold">Bye-bye dental fear</p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Laughing-gas sedation<br />for kids — in Bharuch.
            </h2>
            <p className="mt-5 max-w-xl text-base text-deep-foreground/85 md:text-lg">
              The world's safest dental sedation, now at Little Angels. Your child stays awake & responsive
              while feeling completely calm. Long treatments finish in a single, stress-free visit.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={waUrl("Hi! I'd like to know more about laughing-gas sedation for my child at Little Angels.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-semibold text-white shadow-soft hover:scale-[1.03] transition-smooth">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
              <Link to="/laughing-gas" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-deep hover:scale-[1.03] transition-smooth">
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
              <img src={sedation} alt="Child receiving laughing gas sedation at Little Angels" className="h-full w-full object-cover" loading="lazy" width={911} height={1138} />
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* BEFORE & AFTER — real treatment results */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-script text-2xl text-magenta">Real results</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Before & After</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-deep md:text-5xl">
              Smiles transformed at Little Angels.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Slide to see the difference. Every result begins with a calm, unhurried first visit.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { before: cavityBefore, after: cavityAfter, title: "Tooth-coloured fillings", desc: "Decay restored to a natural, healthy smile." },
              { before: bracesBefore, after: bracesAfter, title: "Braces & orthodontics", desc: "Crowded teeth aligned for confident smiles." },
              { before: cleaningBefore, after: cleaningAfter, title: "Cleaning & polishing", desc: "Stains and plaque removed for sparkling teeth." },
            ].map((item) => (
              <div key={item.title}>
                <BeforeAfter before={item.before} after={item.after} alt={item.title} />
                <h3 className="mt-5 font-display text-lg font-semibold text-deep">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-muted-foreground">
            Representative clinical results. Individual outcomes vary.
          </p>
        </div>
      </section>

      {/* APPOINTMENT + HOURS */}
      <section className="bg-deep py-20 text-deep-foreground md:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 md:px-8 lg:grid-cols-2">
          <div>
            <p className="font-script text-2xl text-gold">Visit us</p>
            <h2 className="mt-2 font-display text-3xl font-semibold md:text-5xl">Book your child's next dental visit.</h2>
            <p className="mt-4 max-w-xl text-deep-foreground/80">
              Call, WhatsApp or just walk in. We'll find a time that works for your family.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-deep shadow-soft hover:scale-[1.03] transition-smooth">
                Book now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${CLINIC.phone}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold backdrop-blur hover:bg-white/10">
                <Phone className="h-4 w-4" /> {CLINIC.phoneDisplay}
              </a>
            </div>

            <div className="mt-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-deep-foreground/85">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span>{CLINIC.address.street}, {CLINIC.address.landmark}, {CLINIC.address.city}, {CLINIC.address.state} {CLINIC.address.postal}</span>
            </div>
          </div>

          <div className="rounded-3xl glass-dark p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Clock className="h-5 w-5 text-gold" /> Clinic hours
            </h3>
            <ul className="mt-5 divide-y divide-white/10 text-sm">
              {[
                ["Monday", "10:00 AM – 9:00 PM"],
                ["Tuesday", "10:00 AM – 9:00 PM"],
                ["Wednesday", "10:00 AM – 9:00 PM"],
                ["Thursday", "10:00 AM – 9:00 PM"],
                ["Friday", "10:00 AM – 9:00 PM"],
                ["Saturday", "10:00 AM – 9:00 PM"],
                ["Sunday", "By appointment"],
              ].map(([d, t]) => (
                <li key={d} className="flex items-center justify-between py-3">
                  <span className="font-medium">{d}</span>
                  <span className="text-deep-foreground/70">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-deep-foreground/60">Lunch break: 2:00 PM – 4:00 PM daily</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}