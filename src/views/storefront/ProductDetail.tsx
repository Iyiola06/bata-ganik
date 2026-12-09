import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatNGN, type Product, type ProductVariant } from '../../lib/api';
import {
  FREE_SHIPPING_THRESHOLD,
  categoryOf,
  isNewProduct,
  loadProduct,
  loadProducts,
  productColors,
  whatsappLink,
} from '../../lib/store';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../../components/ProductCard';

function DetailSkeleton() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
      <div className="lg:col-span-7 aspect-[4/5] bg-stone-200 rounded" />
      <div className="lg:col-span-5 pt-4 space-y-4">
        <div className="h-8 bg-stone-200 rounded w-3/4" />
        <div className="h-4 bg-stone-200 rounded w-1/2" />
        <div className="h-6 bg-stone-200 rounded w-1/4 mt-4" />
      </div>
    </div>
  );
}

const MATERIALS: Record<string, string> = {
  suede: 'Soft genuine suede upper with leather lining and a hand-stitched finish. Brush gently and keep away from water.',
  velvet: 'Plush velvet upper with hand-embroidered detail, grosgrain trim and leather lining. Spot-clean only.',
  patent: 'Mirror-finish patent leather panel with textured leather quarter and leather lining.',
  'calf-hair': 'Calf-hair vamp with croc-embossed nubuck trim and leather lining.',
};
const DEFAULT_MATERIALS =
  'Genuine leather upper, embossed or smooth, with a leather-lined interior stamped with the Ganik Leathers mark and a durable sole.';

export default function ProductDetail() {
  const { id: slug } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { isWished, toggleWish, trackView, recentlyViewed, toast } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [recent, setRecent] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeImg, setActiveImg] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [showSizeError, setShowSizeError] = useState(false);
  const [open, setOpen] = useState<string | null>('details');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError('');
    setActiveImg(0);
    setSelectedSize('');
    setQuantity(1);
    window.scrollTo({ top: 0 });
    Promise.all([loadProduct(slug), loadProducts()])
      .then(([res, all]) => {
        if (!res) {
          setError('Product not found.');
          return;
        }
        const p = res.product;
        setProduct(p);
        const colors = productColors(p);
        setSelectedColor(colors[0]?.name ?? '');
        trackView(p.slug);
        // Top up "related" to four items from the same category
        const have = new Set([p.id, ...res.related.map((r) => r.id)]);
        const extra = all.filter((x) => !have.has(x.id) && categoryOf(x) === categoryOf(p)).slice(0, 4 - res.related.length);
        const rel = [...res.related, ...extra].slice(0, 4);
        // Related items returned by the API only include a main image — hydrate from the full list.
        setRelated(rel.map((r) => all.find((x) => x.id === r.id) ?? r));
      })
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [slug, trackView]);

  useEffect(() => {
    if (!product) return;
    loadProducts().then((all) =>
      setRecent(recentlyViewed.filter((s) => s !== product.slug).map((s) => all.find((p) => p.slug === s)).filter((p): p is Product => !!p).slice(0, 4))
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.slug]);

  const colors = useMemo(() => (product ? productColors(product) : []), [product]);
  const sizes = useMemo(() => {
    if (!product) return [];
    const list = [...new Set(product.variants.map((v) => v.sizeEU))];
    return list.sort((a, b) => Number(a) - Number(b) || a.localeCompare(b));
  }, [product]);

  const variantFor = (size: string): ProductVariant | undefined =>
    product?.variants.find((v) => v.sizeEU === size && (colors.length === 0 || v.color === selectedColor));
  const selectedVariant = selectedSize ? variantFor(selectedSize) : undefined;

  if (loading) {
    return <div className="bg-white min-h-screen pt-32 pb-20"><DetailSkeleton /></div>;
  }
  if (error || !product) {
    return (
      <div className="bg-white min-h-screen pt-28 pb-20 text-center px-6">
        <span className="material-symbols-outlined text-6xl text-slate-300 mt-20">search_off</span>
        <p className="text-slate-600 text-lg mt-3">{error || 'Product not found.'}</p>
        <Link to="/shop" className="mt-4 inline-block text-primary-dark underline">Browse all products</Link>
      </div>
    );
  }

  const wished = isWished(product.slug);
  const price = product.price + (selectedVariant?.priceModifier ?? 0);
  const sale = product.compareAtPrice && product.compareAtPrice > price;
  const inStock = selectedVariant ? selectedVariant.stockQty > 0 : true;
  const lowStock = !product.isStatic && selectedVariant && selectedVariant.stockQty > 0 && selectedVariant.stockQty <= 3;
  const material = product.tags.map((t) => MATERIALS[t]).find(Boolean) ?? DEFAULT_MATERIALS;
  const images = product.images;
  const categoryName = product.category?.name;
  const enquiry = whatsappLink(`Hello Ganik Leathers, I'd like to order: ${product.name}${selectedColor ? ` (${selectedColor})` : ''}${selectedSize ? `, size EU ${selectedSize}` : ''}.`);

  const handleAdd = async () => {
    if (!selectedVariant) {
      setShowSizeError(true);
      document.getElementById('size-picker')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, selectedVariant.id, quantity);
      toast(`${product.name} added to your bag`);
      window.dispatchEvent(new Event('gk:open-cart'));
    } catch (err: any) {
      toast(err?.message ?? 'Could not add to bag. Please try again.', 'error');
    } finally {
      setAdding(false);
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, url });
      else {
        await navigator.clipboard.writeText(url);
        toast('Link copied to clipboard', 'info');
      }
    } catch {
      /* user cancelled */
    }
  };

  const accordions = [
    { id: 'details', title: 'Details', content: product.description ?? '' },
    { id: 'materials', title: 'Materials & care', content: `${material} See our care guide for tips on keeping your pair looking its best.` },
    { id: 'craft', title: 'Heritage & craft', content: product.heritageStory ?? 'Every Ganik pair is cut, stitched and finished by hand in Nigeria, and stamped inside with the Ganik Leathers mark.' },
    { id: 'shipping', title: 'Shipping & returns', content: `Free shipping on orders over ${formatNGN(FREE_SHIPPING_THRESHOLD)}. Delivered in 3–5 business days within Nigeria; 7–14 days internationally. Unworn pairs can be returned within 30 days.` },
  ].filter((a) => a.content);

  return (
    <div className="bg-white min-h-screen pb-28 lg:pb-20">
      {/* Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-28 pb-5 text-xs text-stone-500 uppercase tracking-wider">
        <Link to="/" className="hover:text-primary-dark">Home</Link><span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-primary-dark">Shop</Link>
        {product.category && (<><span className="mx-2">/</span><Link to={`/shop/${product.category.slug}`} className="hover:text-primary-dark">{categoryName}</Link></>)}
        <span className="mx-2">/</span><span className="text-stone-900 font-bold">{product.name}</span>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-28 lg:self-start">
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[640px] hide-scroll">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveImg(i)}
                aria-label={`View image ${i + 1}`}
                className={`w-16 h-20 md:w-20 md:h-24 flex-shrink-0 border-2 rounded-sm overflow-hidden transition ${i === activeImg ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img.url} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 relative bg-stone-100 rounded-lg overflow-hidden aspect-[4/5] cursor-zoom-in group" onClick={() => setLightbox(true)}>
            {images[activeImg] && (
              <img src={images[activeImg].url} alt={images[activeImg].altText ?? product.name} className="w-full h-full object-cover" />
            )}
            <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
              {isNewProduct(product) && <span className="bg-primary text-brand-navy text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">New</span>}
              {sale && <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">Sale</span>}
            </div>
            <span className="absolute bottom-4 right-4 bg-white/90 rounded-full w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined">zoom_in</span>
            </span>
            {images.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + images.length) % images.length); }} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center md:hidden">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % images.length); }} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center md:hidden">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5">
          <p className="text-xs text-stone-400 uppercase tracking-widest mb-2">{product.collection?.name ?? 'Ganik Leathers'}</p>
          <h1 className="font-heading font-semibold tracking-tight text-3xl md:text-4xl text-stone-900 mb-3 leading-tight">{product.name}</h1>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-bold text-primary-dark">{formatNGN(price)}</span>
            {sale && <span className="text-base text-slate-400 line-through">{formatNGN(product.compareAtPrice!)}</span>}
            {selectedVariant && !product.isStatic && (
              <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
                {inStock ? 'In stock' : 'Out of stock'}
              </span>
            )}
          </div>
          <p className="text-stone-600 text-sm leading-relaxed mb-8">{product.description}</p>

          {colors.length > 0 && (
            <div className="mb-6">
              <span className="text-xs font-bold text-stone-900 uppercase tracking-widest block mb-3">
                Colour — <span className="font-normal text-stone-500">{selectedColor}</span>
              </span>
              <div className="flex gap-3 flex-wrap">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => { setSelectedColor(c.name); setSelectedSize(''); }}
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={selectedColor === c.name}
                    className={`w-9 h-9 rounded-full border border-black/10 ring-2 ring-offset-2 transition ${selectedColor === c.name ? 'ring-primary' : 'ring-transparent hover:ring-stone-300'}`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mb-6" id="size-picker">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-stone-900 uppercase tracking-widest">Size (EU)</span>
              <Link to="/size-guide" className="text-xs text-primary-dark underline">Size guide</Link>
            </div>
            <div className={`grid grid-cols-4 sm:grid-cols-5 gap-2 ${showSizeError && !selectedSize ? 'ring-2 ring-red-400 rounded p-1' : ''}`}>
              {sizes.map((size) => {
                const v = variantFor(size);
                const available = product.isStatic || (v?.stockQty ?? 0) > 0;
                return (
                  <button
                    key={size}
                    disabled={!available}
                    onClick={() => { setSelectedSize(size); setShowSizeError(false); }}
                    className={`h-11 border rounded-full text-sm font-medium transition-all ${
                      selectedSize === size
                        ? 'border-brand-navy bg-brand-navy text-white'
                        : available
                          ? 'border-stone-200 text-stone-700 hover:border-primary'
                          : 'border-stone-100 text-stone-300 cursor-not-allowed line-through'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {showSizeError && !selectedSize && <p className="text-xs text-red-600 mt-2">Please choose a size.</p>}
            {lowStock && <p className="text-xs text-amber-700 mt-2 font-medium">Only {selectedVariant!.stockQty} left in this size.</p>}
          </div>

          {/* Actions */}
          {product.isStatic ? (
            <div className="space-y-3 mb-6">
              <div className="bg-amber-50 border border-amber-200 text-amber-900 text-sm rounded p-4">
                Online checkout for this style is opening soon. Send us your colour and size and we&apos;ll confirm availability and take your order directly.
              </div>
              {enquiry ? (
                <a href={enquiry} target="_blank" rel="noopener noreferrer" className="w-full rounded-full bg-[#25D366] hover:bg-[#1fb857] text-white font-bold uppercase tracking-wider text-sm py-4 flex items-center justify-center gap-2 transition-colors">
                  <span className="material-symbols-outlined text-base">chat</span> Order on WhatsApp
                </a>
              ) : (
                <Link to="/contact" className="w-full btn-gold uppercase tracking-wider text-sm py-4 rounded-full flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-base">mail</span> Enquire to order
                </Link>
              )}
            </div>
          ) : (
            <div className="flex gap-3 mb-6">
              <div className="flex items-center border border-stone-200 rounded">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="px-3 py-3 text-stone-600 hover:text-primary"><span className="material-symbols-outlined text-sm">remove</span></button>
                <span className="px-3 text-sm font-medium min-w-[32px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(selectedVariant?.stockQty ?? 10, quantity + 1))} aria-label="Increase quantity" className="px-3 py-3 text-stone-600 hover:text-primary"><span className="material-symbols-outlined text-sm">add</span></button>
              </div>
              <button
                onClick={handleAdd}
                disabled={adding || (!!selectedVariant && !inStock)}
                className={`flex-1 py-3.5 px-6 font-bold uppercase tracking-wider text-sm rounded-full transition-all flex items-center justify-center gap-2 ${
                  selectedVariant && !inStock ? 'bg-stone-200 text-stone-400 cursor-not-allowed' : 'bg-brand-navy text-white hover:bg-brand-navy-light'
                }`}
              >
                {adding ? <span className="animate-spin material-symbols-outlined text-sm">progress_activity</span>
                  : !selectedVariant ? 'Select a size'
                  : !inStock ? 'Out of stock'
                  : <><span className="material-symbols-outlined text-sm">shopping_bag</span> Add to bag · {formatNGN(price * quantity)}</>}
              </button>
            </div>
          )}

          <div className="flex gap-6 text-sm mb-8">
            <button onClick={() => toggleWish(product.slug, product.name)} className="inline-flex items-center gap-2 text-stone-600 hover:text-red-500 transition-colors">
              <span className={`material-symbols-outlined text-xl ${wished ? 'text-red-500' : ''}`} style={{ fontVariationSettings: `'FILL' ${wished ? 1 : 0}` }}>favorite</span>
              {wished ? 'Saved to wishlist' : 'Add to wishlist'}
            </button>
            <button onClick={share} className="inline-flex items-center gap-2 text-stone-600 hover:text-primary-dark transition-colors">
              <span className="material-symbols-outlined text-xl">ios_share</span> Share
            </button>
          </div>

          <ul className="grid grid-cols-1 gap-3 text-sm text-stone-600 border-y border-stone-200 py-5 mb-6">
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary-dark">local_shipping</span>Free delivery over {formatNGN(FREE_SHIPPING_THRESHOLD)} · 3–5 business days in Nigeria</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary-dark">autorenew</span>30-day returns on unworn pairs</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary-dark">workspace_premium</span>Handcrafted · stamped with the Ganik Leathers mark</li>
          </ul>

          <div className="border-t border-stone-200">
            {accordions.map(({ id, title, content }) => (
              <div key={id} className="border-b border-stone-200">
                <button onClick={() => setOpen(open === id ? null : id)} aria-expanded={open === id} className="w-full flex justify-between items-center py-4 text-left text-sm font-bold uppercase tracking-widest text-stone-900 hover:text-primary-dark transition-colors">
                  {title}
                  <span className="material-symbols-outlined text-sm">{open === id ? 'remove' : 'add'}</span>
                </button>
                {open === id && <p className="pb-4 text-sm text-stone-500 leading-relaxed">{content}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-24">
          <h2 className="font-heading font-semibold tracking-tight text-3xl text-stone-900 mb-8">You may also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-20">
          <h2 className="font-heading font-semibold tracking-tight text-3xl text-stone-900 mb-8">Recently viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
            {recent.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Mobile sticky buy bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-200 px-4 py-3 flex items-center gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="leading-tight">
          <p className="text-[11px] text-stone-400 truncate max-w-[130px]">{product.name}</p>
          <p className="font-bold text-primary-dark">{formatNGN(price)}</p>
        </div>
        {product.isStatic ? (
          enquiry ? (
            <a href={enquiry} target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#25D366] text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded text-center">Order on WhatsApp</a>
          ) : (
            <Link to="/contact" className="flex-1 bg-primary text-brand-navy font-bold uppercase tracking-wider text-xs py-3.5 rounded text-center">Enquire to order</Link>
          )
        ) : (
          <button onClick={handleAdd} disabled={adding || (!!selectedVariant && !inStock)} className="flex-1 bg-brand-navy text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded disabled:bg-stone-300">
            {!selectedVariant ? 'Select a size' : !inStock ? 'Out of stock' : 'Add to bag'}
          </button>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && images[activeImg] && (
        <div className="fixed inset-0 z-[90] bg-black/95 flex items-center justify-center" role="dialog" aria-modal="true" onClick={() => setLightbox(false)}>
          <button className="absolute top-5 right-5 text-white" aria-label="Close" onClick={() => setLightbox(false)}><span className="material-symbols-outlined text-4xl">close</span></button>
          {images.length > 1 && (
            <>
              <button className="absolute left-4 text-white" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + images.length) % images.length); }}><span className="material-symbols-outlined text-5xl">chevron_left</span></button>
              <button className="absolute right-4 text-white" aria-label="Next" onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % images.length); }}><span className="material-symbols-outlined text-5xl">chevron_right</span></button>
            </>
          )}
          <img src={images[activeImg].url} alt={product.name} className="max-h-[90vh] max-w-[92vw] object-contain" onClick={(e) => e.stopPropagation()} />
          <p className="absolute bottom-5 text-white/70 text-sm">{activeImg + 1} / {images.length}</p>
        </div>
      )}
    </div>
  );
}
