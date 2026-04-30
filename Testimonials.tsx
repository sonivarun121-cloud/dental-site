import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const REVIEWS = [
  { name: "Priya Shah", treatment: "First Dental Visit", text: "My 3-year-old was terrified of dentists. Dr. Yash made her laugh, showed her every tool, and finished the check-up in 10 minutes. She actually asked when we're going back!" },
  { name: "Rahul Patel", treatment: "Laughing Gas Sedation", text: "Our son needed 4 fillings. With laughing gas it was done in one visit, no crying, no drama. Worth every rupee. The clinic is spotless and the staff is genuinely warm." },
  { name: "Meera Joshi", treatment: "Pulpectomy", text: "I was scared of getting a baby root canal done, but Dr. Yash explained everything calmly. My son didn't even realise it was finished. Truly painless." },
  { name: "Anjali Mehta", treatment: "Braces Consultation", text: "Honest, transparent advice. He told us our daughter doesn't need braces yet and to wait 2 years — when others wanted to start immediately. Trustworthy." },
  { name: "Karan Desai", treatment: "Family Cleaning", text: "Got my own cleaning done while my kids had theirs. One-stop family clinic. Modern equipment, reasonable pricing, and you can tell they really care about kids." },
  { name: "Snehal Bhatt", treatment: "Cavity Fillings", text: "The cartoon-printed ceiling and play zone is genius. My 5-year-old now thinks the dentist is a fun place. Tooth-coloured fillings look perfect." },
];

export function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const next = useCallback(() => embla?.scrollNext(), [embla]);
  const prev = useCallback(() => embla?.scrollPrev(), [embla]);

  return (
    <section className="bg-secondary/40 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-script text-2xl text-magenta">Happy parents</p>
            <h2 className="mt-1 max-w-2xl text-3xl font-semibold md:text-5xl">What families say about us</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} aria-label="Previous review" className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card hover:bg-secondary"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={next} aria-label="Next review" className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card hover:bg-secondary"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {REVIEWS.map((r) => (
              <article key={r.name} className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_60%] lg:flex-[0_0_38%]">
                <div className="h-full rounded-3xl border border-border bg-card p-7 shadow-card">
                  <Quote className="h-8 w-8 text-gold" />
                  <p className="mt-4 text-base leading-relaxed text-foreground">"{r.text}"</p>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                    <div>
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.treatment}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
