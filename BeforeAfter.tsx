import { useRef, useState } from "react";

export function BeforeAfter({ before, after, alt = "Treatment result" }: { before: string; after: string; alt?: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-3xl shadow-card"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      <img src={after} alt={`${alt} — after`} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt={`${alt} — before`} className="h-full w-full object-cover" style={{ width: ref.current?.offsetWidth ?? "100%" }} />
      </div>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(+e.target.value)}
        aria-label="Before after slider"
        className="absolute inset-0 z-10 w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
      <div className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white/90 shadow-lg" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-card text-foreground">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7l-4 5 4 5M16 7l4 5-4 5"/></svg>
        </div>
      </div>
      <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-foreground/80 px-3 py-1 text-xs font-semibold text-background">Before</span>
      <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-deep">After</span>
    </div>
  );
}
