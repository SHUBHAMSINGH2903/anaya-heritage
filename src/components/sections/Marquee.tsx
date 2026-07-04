const partners = [
  'Maison Lafayette',
  'Studio Tanaka',
  'Norden Hospitality',
  'Casa Mira',
  'Hollander & Sons',
  'Atelier Bianchi',
  'Soho House',
  'Aman Resorts',
  'Six Senses',
  'Conran Shop',
  'Christie’s Interiors',
  'Belle Maison',
];

export default function Marquee() {
  return (
    <section className="py-12 border-y border-charcoal/10 bg-ivory overflow-hidden">
      <div className="container-luxe mb-6 text-center">
        <span className="text-[10px] tracking-[0.4em] uppercase text-charcoal/50">
          A small selection of houses we partner with
        </span>
      </div>
      <div className="relative flex overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee items-center gap-12 px-6 font-serif text-2xl md:text-3xl text-charcoal/30">
          {[...partners, ...partners].map((p, i) => (
            <span key={i} className="flex items-center gap-12">
              {p}
              <span className="h-1 w-1 rounded-full bg-gold/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
