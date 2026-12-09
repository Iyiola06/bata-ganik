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
    }, 5500);
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[active];

  return (
    <section
      className="relative bg-ink text-white overflow-hidden min-h-[100svh] flex flex-col grain"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {/* full-bleed photography, faded into navy on the text side */}
      <div className="absolute inset-0 lg:left-[40%] [mask-image:linear-gradient(to_right,transparent,black_30%)]">
        {slides.map((s, i) => (
          <img
            key={s.id}
            src={s.images[0]?.url}
            alt={s.name}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover object-center brightness-[.88] contrast-[1.1] saturate-[1.15] transition-opacity duration-[1400ms] ${i === active ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/40" />
      <div className="hero-glow absolute -right-32 top-10 w-[560px] h-[560px] rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative flex-1 max-w-[1280px] w-full mx-auto px-6 lg:px-8 pt-36 md:pt-44 pb-10 flex flex-col justify-center">
        <span className="rise self-start inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-white/80 border border-white/25 rounded-full px-4 py-1.5 mb-8 backdrop-blur">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Handmade in Nigeria
        </span>
        <h1 className="rise font-heading font-semibold tracking-tight text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.98] mb-6 max-w-3xl" style={{ animationDelay: '.1s' }}>
          Made to last.<br />
          <span className="gold-text">Worn to be seen.</span>
        </h1>
        <p className="rise text-white/70 text-base md:text-lg max-w-md leading-relaxed mb-9" style={{ animationDelay: '.2s' }}>
          Loafers, mules and slides in suede, croc, python and velvet — cut and finished by Nigerian artisans.
        </p>
        <div className="rise flex flex-wrap gap-3" style={{ animationDelay: '.3s' }}>
          <Link to="/shop?sort=newest" className="btn-gold uppercase tracking-widest text-xs sm:text-sm px-8 py-4 rounded-full">
            Shop new arrivals
          </Link>
          <Link to="/shop/loafers" className="border border-white/40 hover:border-primary hover:text-primary backdrop-blur uppercase tracking-widest text-xs sm:text-sm font-medium px-8 py-4 rounded-full transition-colors">
            Explore loafers
          </Link>
        </div>
      </div>

      {/* bottom strip: stats + featured pair */}
      <div className="relative border-t border-white/10 bg-ink/40 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-xs text-white/70">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            <li><b className="text-white font-heading text-base">{count || '—'}</b> styles</li>
            <li>Sizes <b className="text-white font-heading text-base">EU 36–46</b></li>
            <li>Free delivery over <b className="text-white font-heading text-base">{formatNGN(FREE_SHIPPING_THRESHOLD)}</b></li>
            <li className="hidden sm:block"><b className="text-white font-heading text-base">30-day</b> returns</li>
          </ul>
          {current && (
            <Link to={`/products/${current.slug}`} className="group hidden md:flex items-center gap-3 hover:text-primary transition-colors">
              <span className="uppercase tracking-widest text-[10px] text-white/50">Featured</span>
              <span className="font-heading text-sm text-white group-hover:text-primary">{current.name}</span>
              <span className="text-primary font-semibold">{formatNGN(current.price)}</span>
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </Link>
          )}
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Show slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'w-8 bg-primary' : 'w-3 bg-white/30 hover:bg-white/60'}`}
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
        <h2 className="font-heading font-semibold tracking-tight text-3xl md:text-5xl text-slate-900">{title}</h2>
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
                <Link key={c.slug} to={`/shop/${c.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-stone-200 ring-1 ring-transparent hover:ring-primary shadow-sm hover:shadow-2xl transition-all duration-500">
                  {c.imageUrl && (
                    <img src={c.imageUrl} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/10 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-white">
                    <h3 className="font-heading font-semibold text-xl md:text-2xl mb-1">{c.name}</h3>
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
            <Link to="/shop" className="inline-flex items-center gap-2 border border-slate-900 text-slate-900 px-8 py-3.5 rounded-full hover:bg-slate-900 hover:text-white transition-all font-medium tracking-wider text-sm uppercase">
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
              <h2 className="font-heading font-semibold tracking-tight text-4xl md:text-6xl leading-[1.05] mb-6">
                One loafer.<br /><span className="gold-text">{monk.length} colours.</span>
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
              <Link to="/shop?search=monk" className="btn-gold self-start uppercase tracking-widest text-sm px-8 py-4 rounded-full">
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
                <Link key={col.id} to={`/shop?collection=${col.slug}`} className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-stone-200 ring-1 ring-transparent hover:ring-primary transition-all duration-500">
                  {col.imageUrl && <img src={col.imageUrl} alt={col.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <h3 className="font-heading font-semibold text-xl text-white mb-1">{col.name}</h3>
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
            <h2 className="font-heading font-semibold tracking-tight text-4xl md:text-5xl mb-6 leading-[1.08]">
              Craftsmanship begins <br />
              <span className="gold-text">where visibility ends.</span>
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
              <img key={src} src={src} alt="Ganik Leathers footwear" loading="lazy" className={`rounded-3xl object-cover w-full aspect-[3/4] ${i === 1 ? 'mt-10' : ''}`} />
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
                <Link key={img.id} to="/shop" className="relative group aspect-square overflow-hidden rounded-2xl bg-stone-100">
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
      <section className="relative py-24 px-6 bg-gradient-to-br from-ink via-brand-navy to-ink text-white grain overflow-hidden">
        <div className="hero-glow absolute left-1/2 -translate-x-1/2 -top-20 w-[520px] h-[520px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="relative max-w-2xl mx-auto text-center">
          <span className="material-symbols-outlined text-4xl text-primary mb-4">mail</span>
          <h2 className="font-heading font-semibold tracking-tight text-3xl md:text-5xl text-white mb-4">Join the inner circle</h2>
          <p className="text-white/60 mb-8">New drops, restocks and private sales — straight to your inbox.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
