import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Outlet, Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faTwitter, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { useCart } from '../context/CartContext';
import { formatNGN, type Product } from '../lib/api';
import {
  FREE_SHIPPING_THRESHOLD,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
  CONTACT_PHONES,
  categoriesFor,
  loadProducts,
  whatsappLink,
} from '../lib/store';
import { StoreProvider, useStore } from '../context/StoreContext';
import NewsletterForm from '../components/NewsletterForm';

const ANNOUNCEMENTS = [
  `Free delivery on orders over ${formatNGN(FREE_SHIPPING_THRESHOLD)}`,
  'Handcrafted in Nigeria by Ganik Leathers',
  '30-day returns on unworn pairs',
];

function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % ANNOUNCEMENTS.length), 4500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="h-8 bg-gold-sheen text-ink text-[11px] font-bold tracking-[0.18em] uppercase flex items-center justify-center px-4 text-center">
      <span key={i} className="animate-[fadeIn_0.6s_ease]">{ANNOUNCEMENTS[i]}</span>
    </div>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    loadProducts().then(setProducts);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return products
      .filter((p) => {
        const hay = [p.name, p.category?.name ?? '', p.collection?.name ?? '', ...p.tags, ...p.variants.map((v) => v.color ?? '')].join(' ').toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 6);
  }, [q, products]);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/shop?search=${encodeURIComponent(q.trim())}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-brand-navy/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white shadow-2xl">
        <form onSubmit={go} className="max-w-3xl mx-auto px-6 py-6 flex items-center gap-3">
          <span className="material-symbols-outlined text-slate-400">search</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search loafers, slides, colours…"
            className="flex-1 text-lg outline-none placeholder:text-slate-300"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="text-slate-500 hover:text-slate-900">
            <span className="material-symbols-outlined">close</span>
          </button>
        </form>
        {q.trim() && (
          <div className="max-w-3xl mx-auto px-6 pb-6 border-t border-stone-100">
            {results.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">No matches for “{q}”. Try “loafer”, “slide” or a colour.</p>
            ) : (
              <ul className="divide-y divide-stone-100">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link to={`/products/${p.slug}`} onClick={onClose} className="flex items-center gap-4 py-3 hover:bg-stone-50 -mx-2 px-2 rounded">
                      <img src={p.images[0]?.url} alt="" className="w-14 h-14 object-cover rounded bg-stone-100" />
                      <span className="flex-1">
                        <span className="block text-sm font-medium text-slate-900">{p.name}</span>
                        <span className="block text-xs text-slate-400">{p.category?.name ?? p.collection?.name}</span>
                      </span>
                      <span className="text-sm font-bold text-slate-900">{formatNGN(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <button onClick={go} className="mt-2 text-sm text-primary-dark font-medium underline underline-offset-4">View all results</button>
          </div>
        )}
      </div>
    </div>
  );
}

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const wa = whatsappLink('Hello Ganik Leathers, I have a question.');
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 items-end">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-brand-navy text-white shadow-lg flex items-center justify-center hover:bg-primary hover:text-brand-navy transition-colors"
        >
          <span className="material-symbols-outlined">keyboard_arrow_up</span>
        </button>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform">
          <span className="material-symbols-outlined text-3xl">chat</span>
        </a>
      )}
    </div>
  );
}

function Shell() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [categories, setCategories] = useState<{ slug: string; name: string }[]>([]);
  const { cart, itemCount, updateQty, removeItem } = useCart();
  const { wishlist } = useStore();
  const location = useLocation();

  useEffect(() => {
    loadProducts().then((p) => setCategories(categoriesFor(p)));
  }, []);

  useEffect(() => {
    const open = () => setIsCartOpen(true);
    window.addEventListener('gk:open-cart', open);
    return () => window.removeEventListener('gk:open-cart', open);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShopOpen(false);
  }, [location.pathname]);

  const subtotal =
    cart?.items.reduce((sum, item) => sum + (item.product.price + item.variant.priceModifier) * item.quantity, 0) ?? 0;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const navLink = 'text-white/80 hover:text-primary text-sm font-medium tracking-wide uppercase transition-colors';
  const activeLink = ({ isActive }: { isActive: boolean }) => `${navLink} ${isActive ? '!text-primary' : ''}`;

  const iconBtn = 'text-white hover:text-primary transition-colors relative';
  const badge = 'absolute -top-2 -right-2 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-brand-navy';

  return (
    <div className="bg-background-light text-slate-900 antialiased overflow-x-hidden font-display min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded">
        Skip to content
      </a>

      {/* Announcement + header */}
      <div className="fixed top-0 left-0 w-full z-50">
        <AnnouncementBar />
        <header className="bg-gradient-to-r from-ink/95 via-brand-navy/95 to-ink/95 backdrop-blur-md border-b border-primary/30 shadow-[0_1px_0_rgba(201,169,110,0.15)]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
            {/* Left nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
              <NavLink to="/" end className={activeLink}>Home</NavLink>
              <div className="relative" onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
                <NavLink to="/shop" className={activeLink}>Shop</NavLink>
                {shopOpen && (
                  <div className="absolute top-full left-0 pt-4 w-60">
                    <div className="bg-white text-slate-800 rounded shadow-2xl border border-stone-100 py-3">
                      <Link to="/shop" className="block px-5 py-2 text-sm hover:bg-stone-50 hover:text-primary-dark font-medium">All products</Link>
                      <Link to="/shop?sort=newest" className="block px-5 py-2 text-sm hover:bg-stone-50 hover:text-primary-dark">New arrivals</Link>
                      <div className="my-2 border-t border-stone-100" />
                      {categories.map((c) => (
                        <Link key={c.slug} to={`/shop/${c.slug}`} className="block px-5 py-2 text-sm hover:bg-stone-50 hover:text-primary-dark">{c.name}</Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <NavLink to="/collections" className={activeLink}>Collections</NavLink>
            </nav>

            {/* Mobile menu button */}
            <button onClick={() => setIsMobileMenuOpen(true)} className={`lg:hidden ${iconBtn}`} aria-label="Open menu">
              <span className="material-symbols-outlined">menu</span>
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0" aria-label="Bata Ganik by Ganik Leathers — home">
              <img src="/ganik-leathers-logo.jpg" alt="" className="h-11 w-11 rounded-full object-cover ring-1 ring-primary/50 group-hover:ring-primary transition" />
              <span className="font-serif text-xl md:text-2xl font-bold text-white tracking-widest uppercase hidden sm:inline">Bata Ganik</span>
            </Link>

            {/* Right nav */}
            <div className="flex items-center gap-6">
              <nav className="hidden lg:flex items-center gap-8" aria-label="Secondary">
                <NavLink to="/our-story" className={activeLink}>Our Story</NavLink>
                <NavLink to="/contact" className={activeLink}>Contact</NavLink>
              </nav>
              <div className="flex items-center gap-4 lg:pl-6 lg:border-l lg:border-white/10">
                <button onClick={() => setIsSearchOpen(true)} className={iconBtn} aria-label="Search">
                  <span className="material-symbols-outlined text-[22px]">search</span>
                </button>
                <Link to="/wishlist" className={`${iconBtn} hidden sm:block`} aria-label={`Wishlist — ${wishlist.length} saved`}>
                  <span className="material-symbols-outlined text-[22px]">favorite</span>
                  {wishlist.length > 0 && <span className={badge}>{wishlist.length}</span>}
                </Link>
                <Link to="/account" className={`${iconBtn} hidden sm:block`} aria-label="Account">
                  <span className="material-symbols-outlined text-[22px]">person</span>
                </Link>
                <button onClick={() => setIsCartOpen(true)} className={iconBtn} aria-label={`Shopping bag — ${itemCount} items`}>
                  <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
                  {itemCount > 0 && <span className={badge}>{itemCount > 9 ? '9+' : itemCount}</span>}
                </button>
              </div>
            </div>
          </div>
        </header>
      </div>

      {isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} />}

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] flex lg:hidden" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-xs bg-brand-navy text-white shadow-2xl h-full flex flex-col border-r border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <span className="font-serif text-xl font-bold uppercase tracking-widest">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white/60 hover:text-white" aria-label="Close menu">
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
              <Link to="/shop?sort=newest" className="text-lg font-medium text-primary">New arrivals</Link>
              <Link to="/shop" className="text-lg font-medium text-white/90 hover:text-primary">Shop all</Link>
              <div className="pl-4 border-l border-white/10 flex flex-col gap-3">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/shop/${c.slug}`} className="text-white/70 hover:text-primary">{c.name}</Link>
                ))}
              </div>
              {[
                { to: '/collections', label: 'Collections' },
                { to: '/wishlist', label: `Wishlist${wishlist.length ? ` (${wishlist.length})` : ''}` },
                { to: '/our-story', label: 'Our Story' },
                { to: '/contact', label: 'Contact' },
                { to: '/track-order', label: 'Track order' },
                { to: '/account', label: 'Account' },
              ].map(({ to, label }) => (
                <Link key={to} to={to} className="text-lg font-medium text-white/80 hover:text-primary transition-colors">{label}</Link>
              ))}
            </nav>
          </div>
          <div className="flex-1 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        </div>
      )}

      {/* Cart drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <div className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col border-l border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200">
              <h2 className="font-serif text-2xl font-medium text-slate-900">
                Shopping bag {itemCount > 0 && <span className="text-sm font-sans text-primary-dark ml-2">({itemCount})</span>}
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-500 hover:text-slate-900 transition-colors" aria-label="Close bag">
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            {cart && cart.items.length > 0 && (
              <div className="px-6 py-4 bg-stone-50 border-b border-neutral-200">
                <p className="text-xs text-slate-600 mb-2">
                  {remaining > 0 ? <>You&apos;re <strong>{formatNGN(remaining)}</strong> away from free delivery</> : <strong className="text-green-700">You&apos;ve unlocked free delivery 🎉</strong>}
                </p>
                <div className="h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {!cart || cart.items.length === 0 ? (
                <div className="text-center py-16">
                  <span className="material-symbols-outlined text-5xl text-stone-300 mb-4 block">shopping_bag</span>
                  <p className="text-slate-500">Your bag is empty.</p>
                  <Link to="/shop" onClick={() => setIsCartOpen(false)} className="mt-6 inline-block bg-brand-navy text-white px-8 py-3 text-sm uppercase tracking-widest">
                    Start shopping
                  </Link>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <Link to={`/products/${item.product.slug}`} onClick={() => setIsCartOpen(false)} className="w-24 h-32 flex-shrink-0 bg-neutral-100 rounded-sm overflow-hidden">
                      {item.product.images[0] && <img src={item.product.images[0].url} alt={item.product.name} className="w-full h-full object-cover" />}
                    </Link>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <Link to={`/products/${item.product.slug}`} onClick={() => setIsCartOpen(false)} className="font-serif text-base text-slate-900 hover:text-primary-dark transition-colors leading-tight">
                            {item.product.name}
                          </Link>
                          <span className="text-sm font-medium text-slate-900 ml-2">{formatNGN((item.product.price + item.variant.priceModifier) * item.quantity)}</span>
                        </div>
                        {item.variant.color && <p className="text-xs text-slate-500">{item.variant.color}</p>}
                        <p className="text-xs text-slate-500">Size: {item.variant.sizeEU} EU</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-neutral-300 rounded-sm">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} aria-label="Decrease quantity" className="px-2 py-1 text-slate-600 hover:text-primary"><span className="material-symbols-outlined text-xs">remove</span></button>
                          <span className="px-2 text-xs font-medium min-w-[20px] text-center">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} aria-label="Increase quantity" className="px-2 py-1 text-slate-600 hover:text-primary"><span className="material-symbols-outlined text-xs">add</span></button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-xs text-slate-400 hover:text-red-500 transition-colors underline decoration-1 underline-offset-2">Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart && cart.items.length > 0 && (
              <div className="border-t border-neutral-200 p-6 bg-white">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-slate-500">Subtotal</span>
                  <span className="text-lg font-serif font-medium text-slate-900">{formatNGN(subtotal)}</span>
                </div>
                <p className="text-xs text-slate-400 mb-5">Shipping & taxes calculated at checkout</p>
                <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="w-full btn-gold py-4 px-6 rounded-sm tracking-wide uppercase text-sm flex items-center justify-center gap-2">
                  Checkout <span>•</span> {formatNGN(subtotal)}
                </Link>
                <button onClick={() => setIsCartOpen(false)} className="w-full mt-3 text-sm text-slate-500 hover:text-slate-900 underline underline-offset-4">Continue shopping</button>
              </div>
            )}
          </div>
        </div>
      )}

      <main id="main" className="flex-grow">
        <Outlet />
      </main>

      <FloatingButtons />

      {/* Footer */}
      <footer className="bg-gradient-to-b from-brand-navy to-ink text-white pt-20 pb-10 border-t-2 border-primary/50 mt-auto">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 mb-16">
            <div className="col-span-2 lg:col-span-4 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <img src="/ganik-leathers-logo.jpg" alt="Bata Ganik by Ganik Leathers" className="h-12 w-12 rounded-full object-cover ring-1 ring-primary/50" />
                <span className="font-serif text-2xl font-bold uppercase tracking-widest">Bata Ganik</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                A house of handmade luxury footwear by Ganik Leathers. Built for longevity, not for volume.
              </p>
              <div className="flex gap-4">
                {INSTAGRAM_URL ? (
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/60 hover:text-primary transition-colors"><FontAwesomeIcon icon={faInstagram} size="lg" /></a>
                ) : (
                  <span aria-hidden className="text-white/30"><FontAwesomeIcon icon={faInstagram} size="lg" /></span>
                )}
                {WHATSAPP_NUMBER && (
                  <a href={whatsappLink('Hello Ganik Leathers')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-white/60 hover:text-primary transition-colors"><span className="material-symbols-outlined">chat</span></a>
                )}
              </div>
              <div className="space-y-1 text-sm">
                {CONTACT_PHONES.map((ph) => (
                  <a key={ph.tel} href={`tel:${ph.tel}`} className="flex items-center gap-2 text-white/70 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-base">call</span>{ph.display}
                  </a>
                ))}
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">We accept</p>
                <div className="flex flex-wrap gap-2 text-[11px] text-white/70">
                  {['Paystack', 'Visa', 'Mastercard', 'Bank transfer'].map((m) => (
                    <span key={m} className="border border-white/15 rounded px-2 py-1">{m}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <h3 className="text-primary font-bold uppercase text-xs tracking-widest mb-6">Shop</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li><Link to="/shop?sort=newest" className="hover:text-white transition-colors">New arrivals</Link></li>
                {categories.map((c) => (
                  <li key={c.slug}><Link to={`/shop/${c.slug}`} className="hover:text-white transition-colors">{c.name}</Link></li>
                ))}
                <li><Link to="/collections" className="hover:text-white transition-colors">Collections</Link></li>
                <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h3 className="text-primary font-bold uppercase text-xs tracking-widest mb-6">Support</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact us</Link></li>
                <li><Link to="/track-order" className="hover:text-white transition-colors">Track your order</Link></li>
                <li><Link to="/shipping-returns" className="hover:text-white transition-colors">Shipping & returns</Link></li>
                <li><Link to="/size-guide" className="hover:text-white transition-colors">Size guide</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link to="/care-instructions" className="hover:text-white transition-colors">Care instructions</Link></li>
                <li><Link to="/our-story" className="hover:text-white transition-colors">Our story</Link></li>
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-3">
              <h3 className="text-primary font-bold uppercase text-xs tracking-widest mb-6">Stay in the loop</h3>
              <p className="text-white/60 text-sm mb-4">Subscribe for early access to new drops and private sales.</p>
              <NewsletterForm variant="footer" />
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <p>© {new Date().getFullYear()} Ganik Leathers · Bata Ganik. All rights reserved.</p>
              <a href="https://sulvatech.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10 transition-all group">
                <span className="text-[10px] uppercase tracking-widest text-white/30 group-hover:text-white/50 transition-colors">Built by</span>
                <span className="text-primary font-bold tracking-tight text-[11px]">Sulva Tech</span>
              </a>
            </div>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy policy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function StorefrontLayout() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
