import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { waUrl } from "@/data/clinic";
import happyKid from "@/assets/clinic/happy-kid.jpg";
import laughingGas from "@/assets/clinic/laughing-gas-machine.jpg";
import exam from "@/assets/clinic/exam.jpg";
import consultation from "@/assets/clinic/consultation.jpg";

type Slide = {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  image: string;
  cta: { label: string; to?: string; href?: string };
  accent?: string;
};

const SLIDES: Slide[] = [
  {
    eyebrow: "Pediatric & Family Dentistry · Bharuch",
    title: (<><span>Brave smiles begin at </span><span className="font-script text-gold">Little Angels</span></>),
    body: "Premium, painless dental care for kids and families — led by Dr. Yash Lalwani, specialist pediatric dentist.",
    image: happyKid,
    cta: { label: "Book an appointment", to: "/contact" },
  },
  {
    eyebrow: "No more dental fear",
    title: (<><span>Painless dentistry with </span><span className="font-script text-gold">laughing gas</span></>),
    body: "The world's safest sedation, now in Bharuch. Calm, awake and giggly through every treatment.",
    image: laughingGas,
    cta: { label: "Learn how it works", to: "/laughing-gas" },
  },
  {
    eyebrow: "From baby teeth to teen braces",
    title: (<><span>Specialist care for </span><span className="font-script text-gold">every little smile</span></>),
    body: "Checkups, fluoride, sealants, fillings, pulpectomy, braces — all under one calm roof.",
    image: exam,
    cta: { label: "Explore services", to: "/services" },
  },
  {
    eyebrow: "Family dentistry too",
    title: (<><span>While the kids play, </span><span className="font-script text-gold">parents smile too</span></>),
    body: "Whitening, cleanings, crowns and implants for the whole family — same trusted clinic.",
    image: consultation,
    cta: { label: "Chat on WhatsApp", href: waUrl() },
  },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const total = SLIDES.length;
  const next = () => setI((p) => (p + 1) % total);
  const prev = () => setI((p) => (p - 1 + total) % total);

  useEffect(() => {
    const t = setInterval(next, 6500);
    return () => clearInterval(t);
  }, []);

  const s = SLIDES[i];

  return (
    <section className="relative isolate overflow-hidden bg-hero-dark text-deep-foreground">
      {/* Decorative orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sky/30 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-magenta/30 blur-[140px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-2 lg:gap-16 min-h-[640px] md:min-h-[720px]">
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1 text-xs font-medium tracking-wide text-deep-foreground/90">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" /> {s.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
                {s.title}
              </h1>
              <p className="mt-5 max-w-xl text-base text-deep-foreground/80 md:text-lg">{s.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {s.cta.to ? (
                  <Link to={s.cta.to} className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-deep shadow-soft transition-smooth hover:scale-[1.03]">
                    {s.cta.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <a href={s.cta.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-deep shadow-soft transition-smooth hover:scale-[1.03]">
                    {s.cta.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                )}
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-deep-foreground backdrop-blur transition-smooth hover:bg-white/10">
                  Book a visit
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide controls */}
          <div className="mt-10 flex items-center gap-4">
            <button onClick={prev} aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-deep-foreground transition-smooth hover:bg-white/10">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={next} aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-deep-foreground transition-smooth hover:bg-white/10">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-3 bg-white/30"}`}
                />
              ))}
            </div>
            <span className="ml-auto text-xs tabular-nums text-deep-foreground/60">
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-deep"
            >
              <img src={s.image} alt="" className="h-full w-full object-cover" loading="eager" fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-card p-4 shadow-card sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20">
                <Star className="h-5 w-5 fill-gold text-gold" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">5.0 on Google</p>
                <p className="text-sm font-semibold text-foreground">Bharuch's most-loved kids dentist</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
