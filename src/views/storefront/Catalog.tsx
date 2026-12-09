import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { type Collection, type Product, formatNGN } from '../../lib/api';
import {
  categoriesFor,
  categoryOf,
  isNewProduct,
  loadCollections,
  loadProducts,
  productColors,
  totalStock,
} from '../../lib/store';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard';

const PAGE_SIZE = 12;

const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A–Z' },
];

const PRICE_BANDS = [
  { id: 'u30', label: 'Under ₦30,000', min: 0, max: 30000 },
  { id: '30-50', label: '₦30,000 – ₦50,000', min: 30000, max: 50000 },
  { id: '50-75', label: '₦50,000 – ₦75,000', min: 50000, max: 75000 },
  { id: 'o75', label: '₦75,000 and above', min: 75000, max: Infinity },
];

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500 mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function Catalog() {
  const { category: categoryParam } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [all, setAll] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') ?? '');

  const sort = searchParams.get('sort') ?? 'newest';
  const collection = searchParams.get('collection') ?? '';
  const search = (searchParams.get('search') ?? '').trim();
  const color = searchParams.get('color') ?? '';
  const price = searchParams.get('price') ?? '';
  const inStockOnly = searchParams.get('instock') === '1';
  const shown = Number(searchParams.get('shown') ?? PAGE_SIZE);
  const category = categoryParam ?? searchParams.get('category') ?? '';

  useEffect(() => {
    Promise.all([loadProducts(), loadCollections()])
      .then(([p, c]) => {
        setAll(p);
        setCollections(c);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => setSearchInput(searchParams.get('search') ?? ''), [searchParams]);
  useEffect(() => window.scrollTo({ top: 0 }), [categoryParam]);

  const categories = useMemo(() => categoriesFor(all), [all]);
  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    all.forEach((p) => productColors(p).forEach((c) => !map.has(c.name) && map.set(c.name, c.hex)));
    return [...map].map(([name, hex]) => ({ name, hex }));
  }, [all]);

  const filtered = useMemo(() => {
    const band = PRICE_BANDS.find((b) => b.id === price);
    const q = search.toLowerCase();
    const list = all.filter((p) => {
      if (category && categoryOf(p) !== category) return false;
      if (collection && p.collection?.slug !== collection) return false;
      if (color && !productColors(p).some((c) => c.name === color)) return false;
      if (band && (p.price < band.min || p.price >= band.max)) return false;
      if (inStockOnly && !p.isStatic && totalStock(p) === 0) return false;
      if (q) {
        const hay = [p.name, p.description ?? '', p.collection?.name ?? '', p.category?.name ?? '', ...p.tags, ...productColors(p).map((c) => c.name)]
          .join(' ')
          .toLowerCase();
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sort === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(isNewProduct(b)) - Number(isNewProduct(a)) || new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime());
    return sorted;
  }, [all, category, collection, color, price, inStockOnly, search, sort]);

  const setParam = (key: string, value: string) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        value ? next.set(key, value) : next.delete(key);
        next.delete('shown');
        return next;
      },
      { replace: true }
    );

  const setCategory = (slug: string) => {
    const qs = new URLSearchParams(searchParams);
    qs.delete('category');
    qs.delete('shown');
    navigate({ pathname: slug ? `/shop/${slug}` : '/shop', search: qs.toString() });
  };

  const categoryName = categories.find((c) => c.slug === category)?.name;
  const collectionName = collections.find((c) => c.slug === collection)?.name;
  const title = search ? `Results for “${search}”` : categoryName ?? collectionName ?? 'All products';

  const chips: { label: string; clear: () => void }[] = [];
  if (category) chips.push({ label: categoryName ?? category, clear: () => setCategory('') });
  if (collection) chips.push({ label: collectionName ?? collection, clear: () => setParam('collection', '') });
  if (color) chips.push({ label: color, clear: () => setParam('color', '') });
  if (price) chips.push({ label: PRICE_BANDS.find((b) => b.id === price)?.label ?? price, clear: () => setParam('price', '') });
  if (inStockOnly) chips.push({ label: 'In stock', clear: () => setParam('instock', '') });
  if (search) chips.push({ label: `“${search}”`, clear: () => setParam('search', '') });

  const visible = filtered.slice(0, shown);

  const filtersUI = (
    <>
      <FilterGroup title="Category">
        <ul className="space-y-2">
          <li>
            <button onClick={() => setCategory('')} className={`text-sm w-full text-left py-1 ${!category ? 'text-primary-dark font-semibold' : 'text-slate-600 hover:text-primary-dark'}`}>
              All products <span className="text-xs text-slate-400">({all.length})</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button onClick={() => setCategory(c.slug)} className={`text-sm w-full text-left py-1 ${category === c.slug ? 'text-primary-dark font-semibold' : 'text-slate-600 hover:text-primary-dark'}`}>
                {c.name} <span className="text-xs text-slate-400">({all.filter((p) => categoryOf(p) === c.slug).length})</span>
              </button>
            </li>
          ))}
        </ul>
      </FilterGroup>

      {collections.length > 0 && (
        <FilterGroup title="Collection">
          <ul className="space-y-2">
            <li>
              <button onClick={() => setParam('collection', '')} className={`text-sm w-full text-left py-1 ${!collection ? 'text-primary-dark font-semibold' : 'text-slate-600 hover:text-primary-dark'}`}>
                All collections
              </button>
            </li>
            {collections.map((c) => (
              <li key={c.id}>
                <button onClick={() => setParam('collection', c.slug)} className={`text-sm w-full text-left py-1 ${collection === c.slug ? 'text-primary-dark font-semibold' : 'text-slate-600 hover:text-primary-dark'}`}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </FilterGroup>
      )}

      {allColors.length > 0 && (
        <FilterGroup title="Colour">
          <div className="flex flex-wrap gap-2.5">
            {allColors.map((c) => (
              <button
                key={c.name}
                title={c.name}
                aria-label={c.name}
                aria-pressed={color === c.name}
                onClick={() => setParam('color', color === c.name ? '' : c.name)}
                className={`w-7 h-7 rounded-full border border-black/10 ring-2 ring-offset-2 transition ${color === c.name ? 'ring-primary' : 'ring-transparent hover:ring-slate-300'}`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup title="Price">
        <ul className="space-y-2">
          {PRICE_BANDS.map((b) => (
            <li key={b.id}>
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer hover:text-primary-dark">
                <input type="radio" name="price" checked={price === b.id} onChange={() => setParam('price', b.id)} className="accent-[#c9a96e]" />
                {b.label}
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Availability">
        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setParam('instock', e.target.checked ? '1' : '')} className="accent-[#c9a96e]" />
          In stock only
        </label>
      </FilterGroup>
    </>
  );

  return (
    <div className="pb-20 min-h-screen bg-background-light">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-ink via-brand-navy to-ink grain">
        <div className="hero-glow absolute -right-24 -top-10 w-[420px] h-[420px] rounded-full bg-primary/20 blur-[110px]" />
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-8 pt-36 pb-12">
          <nav className="text-xs text-white/50 uppercase tracking-widest mb-4">
            <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-1">/</span>
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            {categoryName && <><span className="mx-1">/</span><span className="text-white">{categoryName}</span></>}
          </nav>
          <h1 className="font-heading font-semibold tracking-tight text-4xl md:text-6xl text-white">{title}</h1>
          {category && categories.find((c) => c.slug === category)?.description && (
            <p className="text-white/60 mt-3 max-w-2xl">{categories.find((c) => c.slug === category)?.description}</p>
          )}
          <form
            className="mt-6 flex max-w-xl"
            onSubmit={(e) => {
              e.preventDefault();
              setParam('search', searchInput.trim());
            }}
          >
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/50 text-xl">search</span>
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search loafers, slides, colours…"
                className="w-full pl-11 pr-4 py-3.5 border border-white/20 rounded-l-full bg-white/10 text-white placeholder-white/40 backdrop-blur focus:bg-white/15 focus:outline-none focus:border-primary text-sm"
              />
            </div>
            <button className="btn-gold px-7 text-sm tracking-wider uppercase rounded-r-full">Search</button>
          </form>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-8">
        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="hidden lg:block lg:w-60 flex-shrink-0">{filtersUI}</aside>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 border border-slate-300 rounded-full px-5 py-2 text-sm font-medium"
                >
                  <span className="material-symbols-outlined text-base">tune</span> Filters
                  {chips.length > 0 && <span className="bg-primary text-brand-navy text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{chips.length}</span>}
                </button>
                {!loading && <p className="text-sm text-slate-500">{filtered.length} {filtered.length === 1 ? 'style' : 'styles'}</p>}
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-500">
                Sort
                <select
                  value={sort}
                  onChange={(e) => setParam('sort', e.target.value)}
                  className="border border-slate-200 rounded px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {SORTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </label>
            </div>

            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {chips.map((c) => (
                  <button key={c.label} onClick={c.clear} className="inline-flex items-center gap-1 bg-white border border-slate-200 hover:border-primary rounded-full pl-3 pr-2 py-1 text-xs text-slate-700">
                    {c.label} <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                ))}
                <button onClick={() => navigate('/shop')} className="text-xs text-primary-dark underline px-2">Clear all</button>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10">
              {loading
                ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
                : visible.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 4} />)}
            </div>

            {!loading && filtered.length > visible.length && (
              <div className="text-center mt-14">
                <p className="text-xs text-slate-400 mb-3">Showing {visible.length} of {filtered.length}</p>
                <button
                  onClick={() => setSearchParams((prev) => { const n = new URLSearchParams(prev); n.set('shown', String(shown + PAGE_SIZE)); return n; }, { replace: true })}
                  className="border border-slate-900 px-10 py-3 text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors"
                >
                  Load more
                </button>
              </div>
            )}

            {!loading && filtered.length === 0 && (
              <div className="text-center py-24">
                <span className="material-symbols-outlined text-5xl text-slate-300">search_off</span>
                <p className="text-slate-600 text-lg mt-3">No styles match your filters.</p>
                <button onClick={() => navigate('/shop')} className="mt-4 text-primary-dark underline text-sm">Clear all filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters"><span className="material-symbols-outlined">close</span></button>
            </div>
            {filtersUI}
            <button onClick={() => setFiltersOpen(false)} className="w-full bg-brand-navy text-white py-3 text-sm uppercase tracking-widest sticky bottom-0">
              Show {filtered.length} styles
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
