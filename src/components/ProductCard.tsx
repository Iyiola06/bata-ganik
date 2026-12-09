import React from 'react'
import { Link } from 'react-router-dom'
import { formatNGN, type Product } from '../lib/api'
import { isNewProduct, productColors, totalStock } from '../lib/store'
import { useStore } from '../context/StoreContext'

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-stone-200 rounded mb-3" />
      <div className="h-3 bg-stone-200 rounded w-1/2 mb-2" />
      <div className="h-4 bg-stone-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-stone-200 rounded w-1/3" />
    </div>
  )
}

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { isWished, toggleWish } = useStore()
  const wished = isWished(product.slug)
  const colors = productColors(product)
  const stock = totalStock(product)
  const soldOut = !product.isStatic && product.variants.length > 0 && stock === 0
  const sale = product.compareAtPrice && product.compareAtPrice > product.price
  const discount = sale ? Math.round((1 - product.price / product.compareAtPrice!) * 100) : 0
  const [main, hover] = product.images

  return (
    <div className="group relative">
      <Link to={`/products/${product.slug}`} className="block">
        <div className="aspect-[3/4] bg-stone-100 overflow-hidden rounded-2xl relative ring-1 ring-stone-200 group-hover:ring-primary/60 shadow-sm group-hover:shadow-xl transition-all duration-500">
          {main && (
            <img
              src={main.url}
              alt={main.altText ?? product.name}
              loading={priority ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                hover ? 'group-hover:opacity-0' : 'group-hover:scale-105'
              } ${soldOut ? 'opacity-60' : ''}`}
            />
          )}
          {hover && (
            <img
              src={hover.url}
              alt={hover.altText ?? product.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            />
          )}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 items-start">
            {soldOut && <span className="bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-widest uppercase">Sold out</span>}
            {!soldOut && sale && <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-widest uppercase">-{discount}%</span>}
            {!soldOut && !sale && isNewProduct(product) && (
              <span className="bg-primary text-brand-navy text-[10px] font-bold px-2.5 py-1 rounded-full tracking-widest uppercase">New</span>
            )}
            {!soldOut && !product.isStatic && stock > 0 && stock <= 5 && (
              <span className="bg-white/90 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider uppercase">Only {stock} left</span>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
            <div className="bg-ink/85 backdrop-blur text-white text-center text-xs font-bold tracking-[0.2em] uppercase py-3.5">
              {product.isStatic ? 'View details' : 'Choose size'}
            </div>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleWish(product.slug, product.name)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wished}
        className="absolute top-2 right-2 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center transition-transform hover:scale-110"
      >
        <span
          className={`material-symbols-outlined text-[20px] ${wished ? 'text-red-500' : 'text-slate-700'}`}
          style={{ fontVariationSettings: `'FILL' ${wished ? 1 : 0}` }}
        >
          favorite
        </span>
      </button>

      <Link to={`/products/${product.slug}`} className="block mt-3">
        <p className="text-[11px] text-slate-400 uppercase tracking-widest mb-1">{product.category?.name ?? product.collection?.name ?? 'Ganik Leathers'}</p>
        <h3 className="font-heading font-medium text-[15px] text-slate-900 leading-snug mb-1 group-hover:text-primary-dark transition-colors">{product.name}</h3>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-brand-navy">{formatNGN(product.price)}</span>
            {sale && <span className="text-xs text-slate-400 line-through">{formatNGN(product.compareAtPrice!)}</span>}
          </div>
          {colors.length > 0 && (
            <div className="flex items-center gap-1" aria-label={`${colors.length} colour${colors.length > 1 ? 's' : ''}`}>
              {colors.slice(0, 4).map((c) => (
                <span key={c.name} title={c.name} className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
              ))}
            </div>
          )}
        </div>
      </Link>
    </div>
  )
}
