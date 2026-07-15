import { Sparkle, Truck, RotateCcw, Percent, Zap } from 'lucide-react';

/* ── Top Announcement Banner (inside fixed header) ── */
const announcements = [
  { icon: Truck, text: 'FREE EXPRESS SHIPPING ON ORDERS OVER $150' },
  { icon: Zap, text: 'NEW SEASON DROP — SS26 COLLECTION IS LIVE' },
  { icon: Percent, text: 'SIGN UP & GET 15% OFF YOUR FIRST ORDER' },
  { icon: RotateCcw, text: '30-DAY EASY RETURNS — WORLDWIDE DELIVERY' },
];

export function AnnouncementBar() {
  const strip = (key: string) => (
    <div key={key} className="flex items-center shrink-0">
      {announcements.map((a, i) => (
        <div key={i} className="flex items-center shrink-0">
          <a.icon size={11} className="text-gold mr-2" />
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/70 whitespace-nowrap">
            {a.text}
          </span>
          <div className="w-1 h-1 rotate-45 bg-gold/50 mx-8" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-9 bg-black border-b border-gold/15 flex items-center overflow-hidden">
      <div className="flex w-max animate-marquee">
        {strip('a')}
        {strip('b')}
      </div>
    </div>
  );
}

/* ── Giant Scrolling Text Divider (H&M / Off-White style) ── */
const marqueeWords = ['NEW DROP', 'SS26 COLLECTION', 'STREETWEAR', 'LUXURY ESSENTIALS', 'LIMITED EDITION'];

export function TextMarquee({ reverse = false }: { reverse?: boolean }) {
  const strip = (key: string) => (
    <div key={key} className="flex items-center shrink-0">
      {marqueeWords.map((word, i) => (
        <div key={i} className="flex items-center shrink-0">
          <span
            className={`text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter whitespace-nowrap px-6 ${
              i % 2 === 0 ? 'text-stroke' : 'text-white/90'
            }`}
          >
            {word}
          </span>
          <Sparkle className="text-gold shrink-0" size={28} />
        </div>
      ))}
    </div>
  );

  return (
    <div className="py-10 lg:py-16 border-y border-white/5 overflow-hidden marquee-hover-pause">
      <div className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee-slow'}`}>
        {strip('a')}
        {strip('b')}
      </div>
    </div>
  );
}

/* ── Brand Strip Marquee ── */
const brands = ['AURA STUDIOS', 'NOIR ESSENTIALS', 'LUXE BASICS', 'ATELIER 26', 'MONO CHROME', 'MAISON AURA'];

export function BrandMarquee() {
  const strip = (key: string) => (
    <div key={key} className="flex items-center shrink-0">
      {brands.map((brand, i) => (
        <div key={i} className="flex items-center shrink-0">
          <span className="text-sm lg:text-base tracking-[0.4em] uppercase text-white/30 hover:text-gold transition-colors duration-300 whitespace-nowrap px-10 cursor-default">
            {brand}
          </span>
          <div className="w-px h-4 bg-white/10" />
        </div>
      ))}
    </div>
  );

  return (
    <section className="py-8 bg-black border-b border-white/5 overflow-hidden marquee-hover-pause">
      <div className="flex w-max animate-marquee-slow">
        {strip('a')}
        {strip('b')}
      </div>
    </section>
  );
}
