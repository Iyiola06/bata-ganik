/**
 * Storefront data layer.
 *
 * Reads products/collections from the API and transparently falls back to the
 * bundled launch catalogue (src/data/catalogue.ts) when the API is unreachable
 * or has no published products yet. Catalogue products are flagged
 * `isStatic: true` so the UI can switch from "Add to bag" to "Enquire to order"
 * until they have been seeded into the database (see prisma/seed-catalogue.ts).
 */

import { api, type Collection, type Product } from './api'
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_COLLECTIONS,
  CATALOGUE_PRODUCTS,
  type CatalogueProduct,
} from '../data/catalogue'

export const FREE_SHIPPING_THRESHOLD = 50000
export const CONTACT_PHONES = [
  { display: '0813 181 5894', tel: '+2348131815894' },
  { display: '0808 823 6597', tel: '+2348088236597' },
]
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '2348131815894').replace(/\D/g, '')
export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? ''

export interface CategoryInfo {
  slug: string
  name: string
  description: string
  imageUrl: string
}

// ── Static catalogue → Product shape ─────────────────────────────

function toProduct(p: CatalogueProduct, index: number): Product {
  const category = CATALOGUE_CATEGORIES.find((c) => c.slug === p.category)
  const collection = CATALOGUE_COLLECTIONS.find((c) => c.slug === p.collection)
  const createdAt = new Date(Date.UTC(2026, 11, 1) - index * 86_400_000).toISOString()
  return {
    id: `static-${p.slug}`,
    name: p.name,
    slug: p.slug,
    sku: p.sku,
    description: p.description,
    heritageStory: null,
    price: p.price,
    compareAtPrice: null,
    collectionId: p.collection,
    collection: collection ? { name: collection.name, slug: collection.slug } : null,
    category: category ? { name: category.name, slug: category.slug } : null,
    createdAt,
    isStatic: true,
    tags: p.isNew ? [...p.tags, 'new'] : p.tags,
    isPublished: true,
    isFeatured: p.isFeatured,
    images: p.images.map((img, i) => ({
      id: `${p.slug}-img-${i}`,
      url: img.url,
      altText: img.alt,
      isMain: i === 0,
      order: i,
    })),
    variants: p.sizes.flatMap((size) =>
      p.colors.map((c) => ({
        id: `static-${p.slug}-${size}-${c.name}`,
        sizeEU: size,
        color: c.name,
        colorHex: c.hex,
        stockQty: p.stock,
        priceModifier: 0,
      }))
    ),
  }
}

export const STATIC_PRODUCTS: Product[] = CATALOGUE_PRODUCTS.map(toProduct)

const STATIC_COLLECTIONS: Collection[] = CATALOGUE_COLLECTIONS.map((c) => ({
  id: `static-${c.slug}`,
  name: c.name,
  slug: c.slug,
  isActive: true,
  description: c.description,
  imageUrl: c.imageUrl,
  _count: { products: CATALOGUE_PRODUCTS.filter((p) => p.collection === c.slug).length },
}))

// ── Helpers ──────────────────────────────────────────────────────

/** Category slug for any product, inferring from tags for database products without a category. */
export function categoryOf(p: Product): string {
  if (p.category?.slug) return p.category.slug
  const t = p.tags.map((x) => x.toLowerCase())
  if (t.some((x) => x.includes('flip'))) return 'flip-flops'
  if (t.some((x) => ['mule', 'slipper', 'babouche'].includes(x))) return 'mules-slippers'
  if (t.some((x) => ['slide', 'sandal', 'thong'].includes(x))) return 'slides-sandals'
  if (t.some((x) => ['loafer', 'oxford', 'shoe', 'boot'].includes(x))) return 'loafers'
  return 'other'
}

export function isNewProduct(p: Product): boolean {
  if (p.tags.map((t) => t.toLowerCase()).includes('new')) return true
  if (!p.createdAt) return false
  return Date.now() - new Date(p.createdAt).getTime() < 45 * 86_400_000
}

export function totalStock(p: Product): number {
  return p.variants.reduce((s, v) => s + Math.max(0, v.stockQty), 0)
}

export function productColors(p: Product): { name: string; hex: string }[] {
  const seen = new Map<string, string>()
  p.variants.forEach((v) => {
    if (v.color && !seen.has(v.color)) seen.set(v.color, v.colorHex ?? '#888888')
  })
  return [...seen].map(([name, hex]) => ({ name, hex }))
}

export function categoriesFor(products: Product[]): CategoryInfo[] {
  const present = new Set(products.map(categoryOf))
  const known: CategoryInfo[] = CATALOGUE_CATEGORIES.filter((c) => present.has(c.slug))
  const extra: CategoryInfo[] = [...present]
    .filter((slug) => slug !== 'other' && !CATALOGUE_CATEGORIES.some((c) => c.slug === slug))
    .map((slug) => {
      const p = products.find((x) => categoryOf(x) === slug)
      return {
        slug,
        name: p?.category?.name ?? slug,
        description: '',
        imageUrl: p?.images[0]?.url ?? '',
      }
    })
  return [...known, ...extra]
}

// ── Hidden items ─────────────────────────────────────────────────
// Kept off the storefront no matter what the database says (test data, withdrawn styles).
const HIDDEN_CATEGORIES = ['test']
const HIDDEN_PRODUCT_SLUGS = ['the-oba-loafer']

export function isHiddenProduct(p: Product): boolean {
  const cat = (p.category?.slug ?? p.category?.name ?? '').toLowerCase()
  return (
    HIDDEN_CATEGORIES.includes(cat) ||
    HIDDEN_PRODUCT_SLUGS.includes(p.slug) ||
    /\boba\b.*\bloafer\b/i.test(p.name)
  )
}

// ── Cached loaders ───────────────────────────────────────────────

let productsPromise: Promise<Product[]> | null = null

/**
 * Bundled catalogue products first, then any database products not already
 * covered by slug (hidden items removed). Remove the bundled part once the
 * catalogue has been seeded into the database.
 */
function mergeWithCatalogue(db: Product[]): Product[] {
  const slugs = new Set(STATIC_PRODUCTS.map((p) => p.slug))
  const live = db.filter((p) => !isHiddenProduct(p))
  const liveBySlug = new Map(live.map((p) => [p.slug, p]))
  // a seeded (real, buyable) copy wins over the bundled one
  const catalogue = STATIC_PRODUCTS.map((p) => liveBySlug.get(p.slug) ?? p)
  return [...catalogue, ...live.filter((p) => !slugs.has(p.slug))]
}

/** Every published product (API first, bundled catalogue as fallback). */
export function loadProducts(force = false): Promise<Product[]> {
  if (productsPromise && !force) return productsPromise
  productsPromise = api
    .get<{ products: Product[] }>('/products?limit=100&sort=newest')
    .then((res) => mergeWithCatalogue(res.products))
    .catch(() => STATIC_PRODUCTS)
  return productsPromise
}

export async function loadCollections(): Promise<Collection[]> {
  try {
    const res = await api.get<{ collections: Collection[] }>('/collections')
    if (res.collections.length > 0) return res.collections
  } catch {
    /* fall through */
  }
  return STATIC_COLLECTIONS
}

export async function loadProduct(
  slug: string
): Promise<{ product: Product; related: Product[] } | null> {
  try {
    const res = await api.get<{ product: Product; related: Product[] }>(`/products/${slug}`)
    if (isHiddenProduct(res.product)) return null
    return { ...res, related: res.related.filter((p) => !isHiddenProduct(p)) }
  } catch {
    const product = STATIC_PRODUCTS.find((p) => p.slug === slug || p.id === slug)
    if (!product) return null
    const cat = categoryOf(product)
    const related = STATIC_PRODUCTS.filter((p) => p.id !== product.id && categoryOf(p) === cat).slice(0, 4)
    return { product, related }
  }
}

export function whatsappLink(message: string): string {
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` : ''
}
