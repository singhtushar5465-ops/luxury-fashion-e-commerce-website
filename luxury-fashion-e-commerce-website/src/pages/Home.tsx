import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, ChevronLeft, ChevronRight, ChevronDown, Quote, Heart, MessageCircle } from 'lucide-react';
import { categories, products, getTrendingProducts, getNewArrivals, getBestsellers } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { TextMarquee, AnnouncementBar } from '@/components/Marquee';

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);

  /* 500vh scroll journey — hero pinned, TEXT scrolls, video plays on its own */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  /* ── AURA intro: hard UNMOUNT past intro zone → overlap impossible ── */
  const [introVisible, setIntroVisible] = useState(() => scrollYProgress.get() < 0.18);
  useEffect(() => {
    const unsub = scrollYProgress.on('change', (p: number) => setIntroVisible(p < 0.18));
    return () => unsub();
  }, [scrollYProgress]);

  /* ── 5 text chapters across the 500vh scroll journey ── */
  const c2Opacity = useTransform(scrollYProgress, [0.2, 0.26, 0.3, 0.35], [0, 1, 1, 0]);
  const c2Y = useTransform(scrollYProgress, [0.2, 0.26, 0.35], [60, 0, -40]);

  const c3Opacity = useTransform(scrollYProgress, [0.4, 0.46, 0.5, 0.56], [0, 1, 1, 0]);
  const c3Y = useTransform(scrollYProgress, [0.4, 0.46, 0.56], [70, 0, -50]);
  const c3Scale = useTransform(scrollYProgress, [0.4, 0.46], [0.94, 1]);

  const c4Opacity = useTransform(scrollYProgress, [0.6, 0.66, 0.7, 0.76], [0, 1, 1, 0]);
  const c4Y = useTransform(scrollYProgress, [0.6, 0.66, 0.76], [60, 0, -40]);

  const c5Opacity = useTransform(scrollYProgress, [0.8, 0.88], [0, 1]);
  const c5Y = useTransform(scrollYProgress, [0.8, 0.88], [60, 0]);

  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  return (
    <section ref={ref} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Video — plays continuously on its own, no scroll-link */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://images.pexels.com/videos/7800545/design-diversity-fashion-female-7800545.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
            className="w-full h-full object-cover pointer-events-none"
          >
            <source
              src="https://videos.pexels.com/video-files/7800545/7800545-uhd_4096_2160_25fps.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
          {/* Cinematic film grain */}
          <div
            className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 250 250\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.7\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
            }}
          />
        </div>

        {/* ── Chapter 1: AURA intro — UNMOUNTS on scroll (zero overlap guarantee) ── */}
        <AnimatePresence mode="wait">
          {introVisible && (
            <motion.div
              key="aura-intro"
              exit={{ opacity: 0, scale: 0.9, y: -80 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            >
              <motion.h1
                initial={{ opacity: 0, letterSpacing: '0.6em', scale: 0.92 }}
                animate={{ opacity: 1, letterSpacing: '0.12em', scale: 1 }}
                transition={{ duration: 1.5, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="text-[26vw] sm:text-[22vw] lg:text-[17vw] font-bold leading-none text-white"
              >
                AURA
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ duration: 1, delay: 1.5, ease: 'easeInOut' }}
                className="h-px bg-gold my-6 lg:my-10"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="text-[10px] sm:text-xs lg:text-sm tracking-[0.5em] uppercase text-white/60"
              >
                Luxury Streetwear & Lifestyle — SS26
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Chapter 2: Craft statement (left-aligned) ── */}
        <motion.div
          style={{ opacity: c2Opacity, y: c2Y }}
          className="absolute inset-0 z-10 flex items-center px-6 lg:px-12 pointer-events-none"
        >
          <div className="max-w-3xl">
            <p className="text-gold text-xs tracking-[0.5em] uppercase mb-6">Chapter 01 — Philosophy</p>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.05]">
              CRAFTED IN <span className="text-gradient">MOTION</span>,<br />
              WORN IN <span className="text-stroke">MOMENTS</span>
            </h2>
          </div>
        </motion.div>

        {/* ── Chapter 3: Brand statement (center) ── */}
        <motion.div
          style={{ opacity: c3Opacity, y: c3Y, scale: c3Scale }}
          className="absolute inset-0 z-10 flex items-center justify-center text-center px-6 pointer-events-none"
        >
          <div>
            <p className="text-gold text-xs tracking-[0.5em] uppercase mb-8">Chapter 02 — The Film</p>
            <h2 className="text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
              <span className="block text-stroke">EVERY FRAME</span>
              <span className="block">IS <span className="text-gradient-gold">COUTURE</span></span>
            </h2>
          </div>
        </motion.div>

        {/* ── Chapter 4: Category lines (giant stacked type) ── */}
        <motion.div
          style={{ opacity: c4Opacity, y: c4Y }}
          className="absolute inset-0 z-10 flex items-center justify-center text-center px-6 pointer-events-none"
        >
          <div>
            <p className="text-gold text-xs tracking-[0.5em] uppercase mb-8">Chapter 03 — The Worlds</p>
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-none">STREETWEAR</h2>
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-stroke leading-none">SKINCARE</h2>
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-none">FOOTWEAR</h2>
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-stroke-gold leading-none">FRAGRANCE</h2>
            </div>
          </div>
        </motion.div>

        {/* ── Chapter 5: Closing CTA ── */}
        <motion.div
          style={{ opacity: c5Opacity, y: c5Y }}
          className="absolute inset-0 z-10 flex items-end justify-center pb-24 text-center px-6 pointer-events-none"
        >
          <div>
            <p className="text-gold text-xs tracking-[0.5em] uppercase mb-6">Chapter 04 — Finale</p>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide mb-8">
              THE COLLECTION <span className="text-gradient">AWAITS</span>
            </h3>
            <Link
              to="/shop"
              className="group pointer-events-auto inline-flex items-center gap-3 px-10 py-4 bg-white text-black text-xs font-medium tracking-[0.25em] uppercase hover:bg-gold transition-all duration-300"
            >
              Enter The Collection
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* ── Film progress rail (right side) ── */}
        <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-10 h-40 w-px bg-white/15">
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="w-full h-full bg-gold origin-top"
          />
        </div>

        {/* ── Scroll hint ── */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-6 lg:left-12 z-10 flex items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-9 h-9 rounded-full border border-white/25 bg-black/30 backdrop-blur-sm flex items-center justify-center"
          >
            <ChevronDown size={16} className="text-gold" />
          </motion.div>
          <span className="text-[10px] tracking-[0.35em] uppercase text-white/50">
            Scroll to play the film
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function CategoryShowcase() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
        >
          Categories
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-light tracking-wide"
        >
          SHOP BY <span className="text-gradient">CATEGORY</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <Link to={`/shop?${cat.id}`} className="group block relative aspect-[4/5] overflow-hidden">
              <motion.img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl lg:text-2xl font-light tracking-wider mb-2">{cat.name}</h3>
                <div className="flex items-center gap-2 text-white/60 text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Explore</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TrendingProducts() {
  const trending = getTrendingProducts();
  
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12 bg-charcoal/30">
      <div className="flex items-end justify-between mb-16">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
          >
            Trending Now
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-light tracking-wide"
          >
            TRENDING <span className="text-gradient">PRODUCTS</span>
          </motion.h2>
        </div>
        <Link to="/shop" className="hidden sm:flex items-center gap-2 text-xs tracking-widest uppercase text-white/60 hover:text-white transition-colors">
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {trending.slice(0, 8).map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}

function NewArrivals() {
  const newArrivals = getNewArrivals();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      setCanScrollLeft(scrollRef.current.scrollLeft > 0);
      setCanScrollRight(
        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      );
    }
  };

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -400 : 400, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 lg:py-32">
      <div className="px-6 lg:px-12 mb-16 flex items-end justify-between">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
          >
            Just Dropped
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-light tracking-wide"
          >
            NEW <span className="text-gradient">ARRIVALS</span>
          </motion.h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-white/50 disabled:opacity-30 transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-white/50 disabled:opacity-30 transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-6 overflow-x-auto hide-scrollbar px-6 lg:px-12 pb-4"
      >
        {newArrivals.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 w-[280px] lg:w-[320px]"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function LuxuryExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
          alt="Experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <motion.div style={{ y }} className="relative z-10 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-6"
          >
            The AURA Experience
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-7xl font-light tracking-wide mb-8"
          >
            CRAFTED FOR THE<br />
            <span className="text-gradient">EXTRAORDINARY</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Every piece in our collection is designed with meticulous attention to detail, 
            using only the finest materials sourced from around the world.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: '50K+', label: 'Happy Customers' },
              { value: '200+', label: 'Premium Products' },
              { value: '4.9', label: 'Average Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl lg:text-4xl font-light text-gradient-gold mb-2">{stat.value}</div>
                <div className="text-xs text-white/40 tracking-widest uppercase">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function SkincareShowcase() {
  const skincareProducts = products.filter(p => p.category === 'skincare').slice(0, 4);

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#f5f0e8]">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-black/40 text-xs tracking-[0.4em] uppercase mb-4"
          >
            Skincare
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-light tracking-wide text-black mb-6"
          >
            RADIANCE<br />
            <span className="text-black/60">REDEFINED</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-black/50 leading-relaxed mb-8 max-w-md"
          >
            Discover our curated skincare collection featuring advanced formulations 
            with clinically proven ingredients for visible results.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/shop?skincare"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-black/80 transition-colors"
            >
              Shop Skincare <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {skincareProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="aspect-square bg-white overflow-hidden mb-3">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-sm font-medium text-black/80 group-hover:text-black transition-colors">{product.name}</h3>
                <p className="text-sm text-black/50 mt-1">${product.price}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FootwearSection() {
  const sneakers = products.filter(p => p.category === 'sneakers').slice(0, 3);

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
        >
          Footwear
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-light tracking-wide"
        >
          STEP INTO <span className="text-gradient">GREATNESS</span>
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {sneakers.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="group"
          >
            <Link to={`/product/${product.id}`}>
              <div className="relative aspect-square bg-gradient-to-b from-graphite to-black overflow-hidden mb-4">
                <motion.img
                  src={product.images[0]}
                  alt={product.name}
                  whileHover={{ rotateY: 15, rotateX: -5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs tracking-widest uppercase text-white/80">View Details</span>
                </div>
              </div>
              <h3 className="text-lg font-light tracking-wide">{product.name}</h3>
              <p className="text-white/40 text-sm mt-1">${product.price}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PerfumeSection() {
  const perfumes = products.filter(p => p.category === 'perfume').slice(0, 3);

  return (
    <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-charcoal to-black" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
          >
            Fragrance
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-light tracking-wide"
          >
            SCENT OF <span className="text-gradient-gold">LUXURY</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {perfumes.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group text-center"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-radial from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <motion.img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain py-8 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-lg font-light tracking-wide mb-2">{product.name}</h3>
                <p className="text-gold text-sm">${product.price}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bestsellers() {
  const bestsellers = getBestsellers();

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12 bg-charcoal/30">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
        >
          Most Loved
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-light tracking-wide"
        >
          BEST<span className="text-gradient">SELLERS</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {bestsellers.slice(0, 8).map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: 'Marcus Chen',
      role: 'Fashion Editor',
      text: 'AURA has completely transformed my wardrobe. The quality of their streetwear is unmatched, and every piece feels like a luxury investment.',
      rating: 5,
    },
    {
      name: 'Sofia Martinez',
      role: 'Creative Director',
      text: 'The attention to detail in every product is remarkable. From the packaging to the product itself, everything screams premium.',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'Sneaker Collector',
      text: 'Finally, a brand that understands sneaker culture. The AURA Runner Pro is now my go-to pair. Comfort and style in perfect harmony.',
      rating: 5,
    },
    {
      name: 'Emma Thompson',
      role: 'Beauty Influencer',
      text: 'Their skincare line is incredible. The hydrating serum has become a staple in my routine. Visible results within weeks.',
      rating: 5,
    },
  ];

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let animationId: number;
    let scrollPos = 0;
    const speed = 0.5;
    
    const animate = () => {
      scrollPos += speed;
      if (scrollPos >= el.scrollWidth / 2) scrollPos = 0;
      el.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="py-24 lg:py-32 overflow-hidden">
      <div className="px-6 lg:px-12 mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
        >
          Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-light tracking-wide"
        >
          WHAT THEY <span className="text-gradient">SAY</span>
        </motion.h2>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto hide-scrollbar px-6 lg:px-12"
      >
        {[...testimonials, ...testimonials].map((t, i) => (
          <motion.div
            key={i}
            className="flex-shrink-0 w-[350px] lg:w-[400px] p-8 bg-white/5 border border-white/5"
          >
            <Quote size={24} className="text-gold/40 mb-4" />
            <p className="text-white/70 leading-relaxed mb-6">{t.text}</p>
            <div className="flex items-center gap-1 mb-4">
              {[...Array(t.rating)].map((_, j) => (
                <Star key={j} size={14} className="fill-gold text-gold" />
              ))}
            </div>
            <div>
              <p className="text-sm font-medium">{t.name}</p>
              <p className="text-xs text-white/40">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Flash Sale Countdown (H&M / Shopify style) ── */
function PromoCountdown() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = Date.now() + 2 * 86400000 + 14 * 3600000 + 37 * 60000;
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor(diff / 3600000) % 24,
        m: Math.floor(diff / 60000) % 60,
        s: Math.floor(diff / 1000) % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: time.d, label: 'Days' },
    { value: time.h, label: 'Hours' },
    { value: time.m, label: 'Min' },
    { value: time.s, label: 'Sec' },
  ];

  return (
    <section className="relative py-24 lg:py-32 px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80"
          alt="Flash Sale"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
        >
          Limited Time Only
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-wide mb-4"
        >
          MIDNIGHT <span className="text-gradient-gold">DROP</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/50 mb-10"
        >
          Up to <span className="text-gold font-medium">40% OFF</span> selected styles — ends soon.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-3 sm:gap-4 mb-10"
        >
          {units.map(u => (
            <div
              key={u.label}
              className="w-20 sm:w-24 py-4 sm:py-5 bg-white/5 backdrop-blur-md border border-white/10"
            >
              <div className="text-3xl sm:text-4xl font-light tabular-nums">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-white/40 mt-1">{u.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-white text-black text-xs font-medium tracking-[0.25em] uppercase hover:bg-gold transition-all duration-300"
          >
            Shop The Sale
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Editorial Lookbook (H&M style) ── */
function LookbookSection() {
  const looks = [
    {
      img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80',
      title: 'Look 01',
      subtitle: 'Street Uniform',
      span: 'row-span-2',
    },
    {
      img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80',
      title: 'Look 02',
      subtitle: 'Crimson Hour',
      span: '',
    },
    {
      img: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=900&q=80',
      title: 'Look 03',
      subtitle: 'Soft Minimal',
      span: '',
    },
    {
      img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80',
      title: 'Look 04',
      subtitle: 'City Motion',
      span: '',
    },
    {
      img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80',
      title: 'Look 05',
      subtitle: 'After Dark',
      span: '',
    },
  ];

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
          >
            Editorial
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-light tracking-wide"
          >
            THE <span className="text-gradient">LOOKBOOK</span>
          </motion.h2>
        </div>
        <Link
          to="/shop"
          className="flex items-center gap-2 text-xs tracking-widest uppercase text-white/60 hover:text-white transition-colors"
        >
          Shop The Looks <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[280px] lg:auto-rows-[320px] gap-4">
        {looks.map((look, i) => (
          <motion.div
            key={look.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className={`group relative overflow-hidden ${look.span}`}
          >
            <img
              src={look.img}
              alt={look.subtitle}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-gold text-[10px] tracking-[0.3em] uppercase mb-1">{look.title}</p>
              <h3 className="text-lg lg:text-xl font-light tracking-wide">{look.subtitle}</h3>
              <div className="flex items-center gap-2 text-white/60 text-[10px] tracking-widest uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span>Shop This Look</span>
                <ArrowRight size={10} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Social Gallery Feed (Shopify IG style) ── */
function SocialGallerySection() {
  const posts = [
    { img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80', likes: '2.4k', comments: '89' },
    { img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80', likes: '4.1k', comments: '132' },
    { img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', likes: '3.3k', comments: '71' },
    { img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80', likes: '5.8k', comments: '204' },
    { img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80', likes: '1.9k', comments: '46' },
    { img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80', likes: '3.7k', comments: '118' },
  ];

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12 bg-charcoal/30">
      <div className="text-center mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-4"
        >
          Community
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-5xl font-light tracking-wide"
        >
          @AURA.<span className="text-gradient">WORLD</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-white/40 mt-4 text-sm"
        >
          Tag us to get featured on the wall
        </motion.p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        {posts.map((post, i) => (
          <motion.a
            key={i}
            href="#"
            onClick={e => e.preventDefault()}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative aspect-square overflow-hidden"
          >
            <img
              src={post.img}
              alt="Community post"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-5">
              <span className="flex items-center gap-1.5 text-sm text-white">
                <Heart size={16} className="fill-white" /> {post.likes}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-white">
                <MessageCircle size={16} /> {post.comments}
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CategoryShowcase />
      <TextMarquee />
      <TrendingProducts />
      <PromoCountdown />
      <NewArrivals />
      {/* Running Announcement Bar — mid page */}
      <div className="py-10">
        <AnnouncementBar />
      </div>
      <LuxuryExperience />
      <SkincareShowcase />
      <FootwearSection />
      <LookbookSection />
      <PerfumeSection />
      <TextMarquee reverse />
      <Bestsellers />
      <SocialGallerySection />
      <Testimonials />
    </div>
  );
}
