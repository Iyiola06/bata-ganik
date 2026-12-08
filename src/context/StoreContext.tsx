import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

/**
 * Lightweight storefront state that lives in the browser:
 *  - wishlist (persisted in localStorage by product slug)
 *  - recently viewed products
 *  - toast notifications
 */

interface Toast {
  id: number
  message: string
  tone: 'success' | 'info' | 'error'
}

interface StoreContextValue {
  wishlist: string[]
  isWished: (slug: string) => boolean
  toggleWish: (slug: string, name?: string) => void
  recentlyViewed: string[]
  trackView: (slug: string) => void
  toast: (message: string, tone?: Toast['tone']) => void
}

const noop = () => {}
const StoreContext = createContext<StoreContextValue>({
  wishlist: [],
  isWished: () => false,
  toggleWish: noop,
  recentlyViewed: [],
  trackView: noop,
  toast: noop,
})

function read(key: string): string[] {
  if (typeof window === 'undefined') return []
  try {
    const v = JSON.parse(window.localStorage.getItem(key) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

function write(key: string, value: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable (private mode) — state still works for this session */
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([])
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([])
  const [toasts, setToasts] = useState<Toast[]>([])
  const wishRef = useRef<string[]>([])

  useEffect(() => {
    wishRef.current = read('gk_wishlist')
    setWishlist(wishRef.current)
    setRecentlyViewed(read('gk_recent'))
  }, [])

  const toast = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t.slice(-2), { id, message, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const toggleWish = useCallback(
    (slug: string, name?: string) => {
      const has = wishRef.current.includes(slug)
      const next = has ? wishRef.current.filter((s) => s !== slug) : [slug, ...wishRef.current]
      wishRef.current = next
      write('gk_wishlist', next)
      setWishlist(next)
      toast(has ? 'Removed from wishlist' : `${name ?? 'Item'} saved to wishlist`, has ? 'info' : 'success')
    },
    [toast]
  )

  const trackView = useCallback((slug: string) => {
    setRecentlyViewed((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 12)
      write('gk_recent', next)
      return next
    })
  }, [])

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlist,
      isWished: (slug) => wishlist.includes(slug),
      toggleWish,
      recentlyViewed,
      trackView,
      toast,
    }),
    [wishlist, recentlyViewed, toggleWish, trackView, toast]
  )

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[80] flex flex-col gap-2 items-center pointer-events-none" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-2 px-5 py-3 rounded-full shadow-xl text-sm font-medium text-white ${
              t.tone === 'error' ? 'bg-red-600' : t.tone === 'info' ? 'bg-slate-700' : 'bg-brand-navy'
            }`}
          >
            <span className="material-symbols-outlined text-base text-primary">
              {t.tone === 'error' ? 'error' : t.tone === 'info' ? 'info' : 'check_circle'}
            </span>
            {t.message}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}
