import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { type Product, type Collection, formatNGN } from '../../lib/api';
import {
  FREE_SHIPPING_THRESHOLD,
  categoriesFor,
  categoryOf,
  isNewProduct,
  loadCollections,
  loadProducts,
} from '../../lib/store';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard';
import NewsletterForm from '../../components/NewsletterForm';

const TRUST = [
  { icon: 'workspace_premium', title: 'Handcrafted leather', body: 'Cut, stitched and finished by hand' },
  { icon: 'local_shipping', title: 'Nationwide delivery', body: `Free over ${formatNGN(FREE_SHIPPING_THRESHOLD)}` },
  { icon: 'lock', title: 'Secure checkout', body: 'Pay by card or bank via Paystack & Stripe' },
  { icon: 'autorenew', title: '30-day returns', body: 'Easy exchanges on unworn pairs' },
];

function Hero({ slides, count }: { slides: Product[]; count: number }) {
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[active];

  return (
    <section
      className="relative bg-gradient-to-br from-ink via-brand-navy to-brand-navy-light text-white overflow-hidden pt-28 md:pt-32 grain"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="hero-glow absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(232,207,143,0.35),transparent_55%)]" />
      <div className="absolute -left-40 bottom-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 items-center pb-16 md:pb-24 min-h-[640px]">
        <div className="order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 text-primary text-xs font-bold tracking-[0.25em] uppercase mb-6">
            <span className="w-8 h-px bg-primary" /> Ganik Leathers · Bata Ganik
          </span>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] mb-6 rise">
            Step into <span className="italic gold-text">heritage.</span>
            <br />
            Walk in <span className="italic">colour.</span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl leading-relaxed mb-10">
            Handmade loafers, mules, slides and sandals in suede, croc, python and velvet — finished by Nigerian
            artisans and built to be worn for years.
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <Link to="/shop?sort=newest" className="btn-gold uppercase tracking-widest text-sm px-8 py-4 rounded-sm">
              Shop new arrivals
            </Link>
            <Link to="/shop/loafers" className="border border-white/30 hover:border-primary hover:text-primary uppercase tracking-widest text-sm font-medium px-8 py-4 rounded-sm transition-colors">
              Explore loafers
            </Link>
          </div>
          <dl className="flex gap-10 text-sm">
            <div><dt className="text-white/50 uppercase tracking-widest text-[10px]">Styles</dt><dd className="font-serif text-3xl">{count || '—'}</dd></div>
            <div><dt className="text-white/50 uppercase tracking-widest text-[10px]">Made in</dt><dd className="font-serif text-3xl">Nigeria</dd></div>
            <div><dt className="text-white/50 uppercase tracking-widest text-[10px]">Sizes</dt><dd className="font-serif text-3xl">EU 36–46</dd></div>
          </dl>
        </div>

        <div className="order-1 lg:order-2 relative mx-auto w-full max-w-[460px]">
          <div className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-primary/40" />
          <div className="relative aspect-[4/5] rounded-t-[999px] rounded-b-2xl overflow-hidden bg-brand-navy-light ring-1 ring-primary/50 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
            {slides.map((s, i) => (
              <img
                key={s.id}
                src={s.images[0]?.url}
                alt={s.name}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === active ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
          </div>
          {current && (
            <Link
              to={`/products/${current.slug}`}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-[88%] bg-white text-slate-900 rounded-lg shadow-xl px-5 py-4 flex items-center justify-between hover:shadow-2xl transition-shadow"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400">Featured</span>
                <span className="block font-serif text-base leading-tight">{current.name}</span>
              </span>
              <span className="font-bold text-sm text-primary-dark">{formatNGN(current.price)}</span>
            </Link>
          )}
          <div className="absolute -right-3 top-10 hidden md:flex flex-col gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Show slide ${i + 1}`}
                className={`w-2 rounded-full transition-all ${i === active ? 'h-8 bg-primary' : 'h-2 bg-white/30 hover:bg-white/60'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
      <div>
        <span className="orn text-xs font-bold tracking-[0.25em] uppercase text-primary-dark mb-3">{eyebrow}</span>
        <h2 className="font-serif text-3xl md:text-5xl text-slate-900">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    Promise.all([loadProducts(), loadCollections()])
      .then(([p, c]) => {
        setProducts(p);
        setCollections(c);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => categoriesFor(products), [products]);
  const heroSlides = useMemo(
    () => products.filter((p) => p.isFeatured && p.images[0]).slice(0, 4).concat(products.filter((p) => !p.isFeatured && p.images[0])).slice(0, 4),
    [products]
  );
  const arrivals = useMemo(() => {
    const fresh = products.filter(isNewProduct);
    return (fresh.length >= 6 ? fresh : [...fresh, ...products.filter((p) => !fresh.includes(p))]).slice(0, 10);
  }, [products]);
  const monk = useMemo(() => products.filter((p) => p.tags.includes('monk-strap')), [products]);
  const tabbed = useMemo(
    () => (tab === 'all' ? products.filter((p) => p.isFeatured) : products.filter((p) => categoryOf(p) === tab)).slice(0, 8),
    [products, tab]
  );
  const gallery = useMemo(() => products.filter((p) => p.images.length > 1).slice(0, 12).map((p) => p.images[1]).slice(0, 6), [products]);

  const scroll = (dir: 'left' | 'right') =>
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });

  return (
    <>
      <Hero slides={heroSlides} count={products.length} />

      {/* Materials marquee */}
      <div className="bg-ink text-primary border-y border-primary/20 overflow-hidden py-3.5" aria-hidden>
        <div className="marquee font-serif italic text-lg tracking-wide">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center">
              {['Genuine suede', 'Exotic croc', 'Python', 'Lizard', 'Royal velvet', 'Handmade in Nigeria', 'Gold-tone hardware'].map((t) => (
                <span key={t} className="flex items-center">
                  <span className="px-8 whitespace-nowrap">{t}</span>
                  <span className="text-primary/50 text-xs">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Trust bar */}
      <section className="bg-cream border-b border-primary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST.map((t) => (
            <div key={t.title} className="flex items-center gap-3">
              <span className="material-symbols-outlined text-3xl text-primary-dark">{t.icon}</span>
              <div>
                <p className="text-sm font-bold text-slate-900">{t.title}</p>
                <p className="text-xs text-slate-500">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by category */}
      {categories.length > 0 && (
        <section className="py-20 px-6 lg:px-12 bg-background-light">
          <div className="max-w-[1440px] mx-auto">
            <SectionHeading eyebrow="Shop by category" title="Find your pair" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {categories.map((c) => (
                <Link key={c.slug} to={`/shop/${c.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-stone-200 ring-1 ring-transparent hover:ring-primary shadow-sm hover:shadow-2xl transition-all duration-500">
                  {c.imageUrl && (
                    <img src={c.imageUrl} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/10 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-white">
                    <h3 className="font-serif text-xl md:text-2xl mb-1">{c.name}</h3>
                    <span className="inline-flex items-center gap-1 text-xs tracking-widest uppercase text-primary group-hover:gap-2 transition-all">
                      Shop now <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New arrivals slider */}
      <section className="py-20 px-6 lg:px-12 bg-white/60">
        <div className="max-w-[1440px] mx-auto">
          <SectionHeading
            eyebrow="Just landed"
            title="New arrivals"
            action={
              <div className="flex gap-3">
                <button onClick={() => scroll('left')} aria-label="Scroll left" className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-100 transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </button>
                <button onClick={() => scroll('right')} aria-label="Scroll right" className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-100 transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            }
          />
          <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-4 snap-x scroll-smooth hide-scroll">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <div key={i} className="flex-shrink-0 w-[240px] md:w-[280px]"><ProductCardSkeleton /></div>)
              : arrivals.map((p, i) => (
                  <div key={p.id} className="flex-shrink-0 w-[240px] md:w-[280px] snap-start">
                    <ProductCard product={p} priority={i < 3} />
                  </div>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/shop" className="inline-flex items-center gap-2 border border-slate-900 text-slate-900 px-8 py-3 hover:bg-slate-900 hover:text-white transition-all font-medium tracking-wider text-sm uppercase">
              View all products <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Colour story */}
      {monk.length >= 3 && (
        <section className="bg-gradient-to-br from-ink to-brand-navy text-white">
          <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2">
            <div className="relative min-h-[420px] lg:min-h-[620px]">
              <img src="/products/cover-2.jpg" alt="The Ganik monk loafer in six suede colours" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="px-6 lg:px-16 py-16 lg:py-24 flex flex-col justify-center">
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-primary mb-4">The signature loafer</span>
              <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-6">
                One loafer.<br /><span className="italic gold-text">{monk.length} colours.</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                Our cross-strap monk loafer in soft suede — Forest Green, Crimson Red, Midnight Black, Mahogany, Cognac Tan
                and Stone Grey. Pick the colour that matches your mood.
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                {monk.map((p) => (
                  <Link key={p.id} to={`/products/${p.slug}`} className="group flex flex-col items-center gap-2 w-[84px]" title={p.name}>
                    <span className="w-[84px] h-[84px] rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-primary transition">
                      <img src={p.images[0]?.url} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                    </span>
                    <span className="text-[11px] text-white/70 group-hover:text-primary text-center leading-tight">
                      {p.variants[0]?.color ?? p.name}
                    </span>
                  </Link>
                ))}
              </div>
              <Link to="/shop?search=monk" className="btn-gold self-start uppercase tracking-widest text-sm px-8 py-4 rounded-sm">
                Shop the monk loafer
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Tabbed best-of grid */}
      <section className="py-20 px-6 lg:px-12 bg-background-light">
        <div className="max-w-[1440px] mx-auto">
          <SectionHeading eyebrow="Customer favourites" title="Best of Ganik" />
          <div className="flex gap-2 overflow-x-auto hide-scroll mb-10 -mx-1 px-1">
            {[{ slug: 'all', name: 'Featured' }, ...categories].map((c) => (
              <button
                key={c.slug}
                onClick={() => setTab(c.slug)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  tab === c.slug ? 'bg-brand-navy text-white border-brand-navy' : 'border-slate-300 text-slate-600 hover:border-primary hover:text-primary-dark'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : tabbed.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          {!loading && tabbed.length === 0 && <p className="text-center text-slate-500 py-10">Nothing here yet — check back soon.</p>}
        </div>
      </section>

      {/* Collections */}
      {collections.length > 0 && (
        <section className="py-20 px-6 lg:px-12 bg-white/60">
          <div className="max-w-[1440px] mx-auto">
            <SectionHeading
              eyebrow="Our world"
              title="Explore collections"
              action={<Link to="/collections" className="text-sm text-primary-dark font-medium underline underline-offset-4">All collections</Link>}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {collections.slice(0, 4).map((col) => (
                <Link key={col.id} to={`/shop?collection=${col.slug}`} className="group relative aspect-[4/5] overflow-hidden rounded bg-stone-200">
                  {col.imageUrl && <img src={col.imageUrl} alt={col.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <h3 className="font-serif text-xl text-white mb-1">{col.name}</h3>
                    {col._count && <p className="text-white/70 text-sm">{col._count.products} styles</p>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Heritage */}
      <section className="relative py-24 px-6 lg:px-12 bg-gradient-to-br from-brand-navy via-brand-navy to-ink text-white grain">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-primary mb-4 block">Our heritage</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
              Craftsmanship begins <br />
              <span className="italic gold-text">where visibility ends.</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl">
              Ganik Leathers is the house behind Bata Ganik — a footwear brand built on integrity, structure and quality
              that lasts. Every pair is cut, stitched and finished by hand and stamped with our mark inside.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/our-story" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all">
                Read our story <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 text-white/80 hover:text-primary font-medium transition-all">
                Bespoke & wholesale enquiries <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-xl grid grid-cols-2 gap-4">
            {[
              '/products/royal-crest-velvet-loafer-navy-1.jpg',
              '/products/leather-thong-sandal-chocolate-1.jpg',
            ].map((src, i) => (
              <img key={src} src={src} alt="Ganik Leathers footwear" loading="lazy" className={`rounded object-cover w-full aspect-[3/4] ${i === 1 ? 'mt-10' : ''}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length >= 4 && (
        <section className="py-20 px-6 lg:px-12 bg-white/60">
          <div className="max-w-[1440px] mx-auto">
            <SectionHeading eyebrow="In detail" title="Details you can feel" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {gallery.map((img, i) => (
                <Link key={img.id} to="/shop" className="relative group aspect-square overflow-hidden rounded bg-stone-100">
                  <img src={img.url} alt={img.altText ?? `Ganik detail ${i + 1}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <span className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/40 transition-colors flex items-center justify-center">
                    <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 transition-opacity text-3xl">add</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-20 px-6 bg-background-light">
        <div className="max-w-2xl mx-auto text-center">
          <span className="material-symbols-outlined text-4xl text-primary mb-4">mail</span>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900 mb-4">Join the inner circle</h2>
          <p className="text-slate-600 mb-8">New drops, restocks and private sales — straight to your inbox.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
