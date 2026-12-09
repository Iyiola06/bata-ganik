import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../lib/api';
import { loadProducts } from '../../lib/store';
import { useStore } from '../../context/StoreContext';
import ProductCard, { ProductCardSkeleton } from '../../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useStore();
  const [all, setAll] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts().then(setAll).finally(() => setLoading(false));
  }, []);

  const items = wishlist.map((slug) => all.find((p) => p.slug === slug)).filter((p): p is Product => !!p);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background-light">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <span className="text-xs font-bold tracking-[0.25em] uppercase text-primary-dark block mb-2">Saved for later</span>
        <h1 className="font-heading font-semibold tracking-tight text-4xl md:text-5xl text-slate-900 mb-10">Your wishlist</h1>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div>
        ) : items.length === 0 ? (
          <div className="text-center py-24">
            <span className="material-symbols-outlined text-6xl text-slate-300">favorite</span>
            <p className="text-slate-600 text-lg mt-4">Nothing saved yet.</p>
            <p className="text-slate-400 text-sm mt-1">Tap the heart on any style to keep it here.</p>
            <Link to="/shop" className="mt-6 inline-block bg-brand-navy text-white px-8 py-3 text-sm uppercase tracking-widest">Browse the shop</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
