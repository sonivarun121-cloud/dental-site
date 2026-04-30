const ITEMS = [
  "Cavity Fillings","Laughing Gas","Tooth-Coloured Fillings","Pulpectomy","Sealants",
  "Fluoride Varnish","Kids Braces","Smile Makeover","Family Dentistry","Painless Treatment",
];

export function Marquee() {
  const list = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-border bg-foreground py-5 text-background">
      <div className="flex w-max animate-marquee gap-12">
        {list.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl font-medium md:text-3xl">
            {t}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
