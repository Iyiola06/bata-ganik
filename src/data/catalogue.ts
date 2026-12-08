/**
 * Ganik Leathers launch catalogue.
 *
 * Single source of truth for the product photography added in /public/products.
 * It is used in two ways:
 *   1. `prisma/seed-catalogue.ts` upserts these products into the database
 *      (non-destructive) so cart, checkout and the admin panel work with them.
 *   2. The storefront falls back to this list when the API returns no products,
 *      so the shop is never empty.
 *
 * !! PRICES AND STOCK ARE PLACEHOLDERS. Review `price` and `stock` below (or edit
 * !! each product later in /admin/products) before taking real orders.
 */

export interface CatalogueColor { name: string; hex: string }
export interface CatalogueImage { url: string; alt: string }
export interface CatalogueProduct {
  slug: string
  sku: string
  name: string
  category: string
  collection: string
  price: number
  colors: CatalogueColor[]
  sizes: string[]
  description: string
  tags: string[]
  images: CatalogueImage[]
  isFeatured: boolean
  isNew: boolean
  stock: number
}
export interface CatalogueGroup { slug: string; name: string; description: string; imageUrl: string }

export const DEFAULT_MEN_SIZES = ['40', '41', '42', '43', '44', '45', '46']
export const PLACEHOLDER_STOCK_PER_SIZE = 10

export const CATALOGUE_CATEGORIES: CatalogueGroup[] = [
  {
    "slug": "loafers",
    "name": "Loafers",
    "description": "Hand-finished slip-ons in suede, croc, lizard, python and velvet.",
    "imageUrl": "/products/monk-suede-loafer-forest-green-1.jpg"
  },
  {
    "slug": "mules-slippers",
    "name": "Mules & Slippers",
    "description": "Backless mules, babouche slippers and heeled mules.",
    "imageUrl": "/products/white-horsebit-mule-1.jpg"
  },
  {
    "slug": "slides-sandals",
    "name": "Slides & Sandals",
    "description": "Cross-strap slides and leather thong sandals for warm days.",
    "imageUrl": "/products/red-woven-cross-slide-1.jpg"
  },
  {
    "slug": "flip-flops",
    "name": "Flip-Flops",
    "description": "Leather and suede thongs on cushioned leather footbeds.",
    "imageUrl": "/products/suede-strap-flip-flop-black-1.jpg"
  }
]

export const CATALOGUE_COLLECTIONS: CatalogueGroup[] = [
  {
    "slug": "the-suede-edit",
    "name": "The Suede Edit",
    "description": "Soft genuine suede in six colours — the signature Ganik monk loafer.",
    "imageUrl": "/products/cover-2.jpg"
  },
  {
    "slug": "exotic-skins",
    "name": "Exotic Skins",
    "description": "Python, croc, lizard and leopard textures for the bold.",
    "imageUrl": "/products/python-monk-loafer-natural-1.jpg"
  },
  {
    "slug": "statement-pieces",
    "name": "Statement Pieces",
    "description": "Velvet crests, horsebits and gold — made to be noticed.",
    "imageUrl": "/products/royal-crest-velvet-loafer-navy-1.jpg"
  },
  {
    "slug": "slides-sandals",
    "name": "Slides & Sandals",
    "description": "Easy leather footwear for warm days.",
    "imageUrl": "/products/navy-crest-cross-slide-1.jpg"
  }
]

export const CATALOGUE_PRODUCTS: CatalogueProduct[] = [
  {
    "slug": "monk-suede-loafer-forest-green",
    "sku": "GL-001-MSLF",
    "name": "Monk Suede Loafer — Forest Green",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 55000,
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#2f4a2a"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slip-on with a signature cross-over monk strap, hand-stitched contrast seams and a clean tapered toe. Soft genuine suede upper, leather-lined and stamped with the Ganik Leathers mark, finished on a lightweight sole with a gold-tone heel plate.",
    "tags": [
      "loafer",
      "suede",
      "monk-strap",
      "green"
    ],
    "images": [
      {
        "url": "/products/monk-suede-loafer-forest-green-1.jpg",
        "alt": "Monk Suede Loafer — Forest Green — view 1"
      },
      {
        "url": "/products/monk-suede-loafer-forest-green-2.jpg",
        "alt": "Monk Suede Loafer — Forest Green — view 2"
      },
      {
        "url": "/products/monk-suede-loafer-forest-green-3.jpg",
        "alt": "Monk Suede Loafer — Forest Green — view 3"
      },
      {
        "url": "/products/monk-suede-loafer-forest-green-4.jpg",
        "alt": "Monk Suede Loafer — Forest Green — view 4"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "monk-suede-loafer-crimson-red",
    "sku": "GL-002-MSLC",
    "name": "Monk Suede Loafer — Crimson Red",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 55000,
    "colors": [
      {
        "name": "Crimson Red",
        "hex": "#c1121f"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slip-on with a signature cross-over monk strap, hand-stitched contrast seams and a clean tapered toe. Soft genuine suede upper, leather-lined and stamped with the Ganik Leathers mark, finished on a lightweight sole with a gold-tone heel plate.",
    "tags": [
      "loafer",
      "suede",
      "monk-strap",
      "red"
    ],
    "images": [
      {
        "url": "/products/monk-suede-loafer-crimson-red-1.jpg",
        "alt": "Monk Suede Loafer — Crimson Red — view 1"
      },
      {
        "url": "/products/monk-suede-loafer-crimson-red-2.jpg",
        "alt": "Monk Suede Loafer — Crimson Red — view 2"
      },
      {
        "url": "/products/monk-suede-loafer-crimson-red-3.jpg",
        "alt": "Monk Suede Loafer — Crimson Red — view 3"
      },
      {
        "url": "/products/monk-suede-loafer-crimson-red-4.jpg",
        "alt": "Monk Suede Loafer — Crimson Red — view 4"
      },
      {
        "url": "/products/monk-suede-loafer-crimson-red-5.jpg",
        "alt": "Monk Suede Loafer — Crimson Red — view 5"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "monk-suede-loafer-midnight-black",
    "sku": "GL-003-MSLM",
    "name": "Monk Suede Loafer — Midnight Black",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 55000,
    "colors": [
      {
        "name": "Midnight Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slip-on with a signature cross-over monk strap, hand-stitched contrast seams and a clean tapered toe. Soft genuine suede upper, leather-lined and stamped with the Ganik Leathers mark, finished on a lightweight sole with a gold-tone heel plate.",
    "tags": [
      "loafer",
      "suede",
      "monk-strap",
      "black"
    ],
    "images": [
      {
        "url": "/products/monk-suede-loafer-midnight-black-1.jpg",
        "alt": "Monk Suede Loafer — Midnight Black — view 1"
      },
      {
        "url": "/products/monk-suede-loafer-midnight-black-2.jpg",
        "alt": "Monk Suede Loafer — Midnight Black — view 2"
      },
      {
        "url": "/products/monk-suede-loafer-midnight-black-3.jpg",
        "alt": "Monk Suede Loafer — Midnight Black — view 3"
      },
      {
        "url": "/products/monk-suede-loafer-midnight-black-4.jpg",
        "alt": "Monk Suede Loafer — Midnight Black — view 4"
      },
      {
        "url": "/products/monk-suede-loafer-midnight-black-5.jpg",
        "alt": "Monk Suede Loafer — Midnight Black — view 5"
      },
      {
        "url": "/products/monk-suede-loafer-midnight-black-6.jpg",
        "alt": "Monk Suede Loafer — Midnight Black — view 6"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "monk-suede-loafer-mahogany",
    "sku": "GL-004-MSLM",
    "name": "Monk Suede Loafer — Mahogany",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 55000,
    "colors": [
      {
        "name": "Mahogany",
        "hex": "#5a2018"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slip-on with a signature cross-over monk strap, hand-stitched contrast seams and a clean tapered toe. Soft genuine suede upper, leather-lined and stamped with the Ganik Leathers mark, finished on a lightweight sole with a gold-tone heel plate.",
    "tags": [
      "loafer",
      "suede",
      "monk-strap",
      "brown"
    ],
    "images": [
      {
        "url": "/products/monk-suede-loafer-mahogany-1.jpg",
        "alt": "Monk Suede Loafer — Mahogany — view 1"
      },
      {
        "url": "/products/monk-suede-loafer-mahogany-2.jpg",
        "alt": "Monk Suede Loafer — Mahogany — view 2"
      },
      {
        "url": "/products/monk-suede-loafer-mahogany-3.jpg",
        "alt": "Monk Suede Loafer — Mahogany — view 3"
      },
      {
        "url": "/products/monk-suede-loafer-mahogany-4.jpg",
        "alt": "Monk Suede Loafer — Mahogany — view 4"
      },
      {
        "url": "/products/monk-suede-loafer-mahogany-5.jpg",
        "alt": "Monk Suede Loafer — Mahogany — view 5"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "monk-suede-loafer-cognac-tan",
    "sku": "GL-005-MSLC",
    "name": "Monk Suede Loafer — Cognac Tan",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 55000,
    "colors": [
      {
        "name": "Cognac Tan",
        "hex": "#b8672a"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slip-on with a signature cross-over monk strap, hand-stitched contrast seams and a clean tapered toe. Soft genuine suede upper, leather-lined and stamped with the Ganik Leathers mark, finished on a lightweight sole with a gold-tone heel plate.",
    "tags": [
      "loafer",
      "suede",
      "monk-strap",
      "tan"
    ],
    "images": [
      {
        "url": "/products/monk-suede-loafer-cognac-tan-1.jpg",
        "alt": "Monk Suede Loafer — Cognac Tan — view 1"
      },
      {
        "url": "/products/monk-suede-loafer-cognac-tan-2.jpg",
        "alt": "Monk Suede Loafer — Cognac Tan — view 2"
      },
      {
        "url": "/products/monk-suede-loafer-cognac-tan-3.jpg",
        "alt": "Monk Suede Loafer — Cognac Tan — view 3"
      },
      {
        "url": "/products/monk-suede-loafer-cognac-tan-4.jpg",
        "alt": "Monk Suede Loafer — Cognac Tan — view 4"
      },
      {
        "url": "/products/monk-suede-loafer-cognac-tan-5.jpg",
        "alt": "Monk Suede Loafer — Cognac Tan — view 5"
      },
      {
        "url": "/products/monk-suede-loafer-cognac-tan-6.jpg",
        "alt": "Monk Suede Loafer — Cognac Tan — view 6"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "monk-suede-loafer-stone-grey",
    "sku": "GL-006-MSLS",
    "name": "Monk Suede Loafer — Stone Grey",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 55000,
    "colors": [
      {
        "name": "Stone Grey",
        "hex": "#6f6a66"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slip-on with a signature cross-over monk strap, hand-stitched contrast seams and a clean tapered toe. Soft genuine suede upper, leather-lined and stamped with the Ganik Leathers mark, finished on a lightweight sole with a gold-tone heel plate.",
    "tags": [
      "loafer",
      "suede",
      "monk-strap",
      "grey"
    ],
    "images": [
      {
        "url": "/products/monk-suede-loafer-stone-grey-1.jpg",
        "alt": "Monk Suede Loafer — Stone Grey — view 1"
      },
      {
        "url": "/products/monk-suede-loafer-stone-grey-2.jpg",
        "alt": "Monk Suede Loafer — Stone Grey — view 2"
      },
      {
        "url": "/products/monk-suede-loafer-stone-grey-3.jpg",
        "alt": "Monk Suede Loafer — Stone Grey — view 3"
      },
      {
        "url": "/products/monk-suede-loafer-stone-grey-4.jpg",
        "alt": "Monk Suede Loafer — Stone Grey — view 4"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "mirror-patent-loafer-gunmetal",
    "sku": "GL-007-MPLG",
    "name": "Mirror Patent Loafer — Gunmetal",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 80000,
    "colors": [
      {
        "name": "Gunmetal",
        "hex": "#3a3436"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Evening-ready monk loafer pairing a glittering textured leather quarter with a mirror-finish patent vamp. Beaded piping at the collar, leather lining and a slim stacked heel.",
    "tags": [
      "loafer",
      "patent",
      "evening",
      "metallic"
    ],
    "images": [
      {
        "url": "/products/mirror-patent-loafer-gunmetal-1.jpg",
        "alt": "Mirror Patent Loafer — Gunmetal — view 1"
      },
      {
        "url": "/products/mirror-patent-loafer-gunmetal-2.jpg",
        "alt": "Mirror Patent Loafer — Gunmetal — view 2"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "python-monk-loafer-natural",
    "sku": "GL-008-PMLN",
    "name": "Python Monk Loafer — Natural",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 75000,
    "colors": [
      {
        "name": "Natural Python",
        "hex": "#d8cdbb"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Python-print leather in a bold natural palette, cut as a monk-strap loafer with black piping and a hidden gold buckle detail. A statement for confident dressers.",
    "tags": [
      "loafer",
      "python",
      "print",
      "monk-strap"
    ],
    "images": [
      {
        "url": "/products/python-monk-loafer-natural-1.jpg",
        "alt": "Python Monk Loafer — Natural — view 1"
      },
      {
        "url": "/products/python-monk-loafer-natural-2.jpg",
        "alt": "Python Monk Loafer — Natural — view 2"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "python-penny-loafer-sand",
    "sku": "GL-009-PPLS",
    "name": "Python Penny Loafer — Sand",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 75000,
    "colors": [
      {
        "name": "Sand Python",
        "hex": "#a89a82"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A classic penny loafer reworked in a soft sand python-print leather with tonal edge stitching and a slim sole carrying the Italia heel plate.",
    "tags": [
      "loafer",
      "python",
      "penny"
    ],
    "images": [
      {
        "url": "/products/python-penny-loafer-sand-1.jpg",
        "alt": "Python Penny Loafer — Sand — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "python-tassel-loafer-natural",
    "sku": "GL-010-PTLN",
    "name": "Python Tassel Loafer — Natural",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 75000,
    "colors": [
      {
        "name": "Natural Python",
        "hex": "#d8cdbb"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Python-print leather meets a gold-detailed tassel. A polished slip-on with black binding and a slim leather-lined interior.",
    "tags": [
      "loafer",
      "python",
      "tassel"
    ],
    "images": [
      {
        "url": "/products/python-tassel-loafer-natural-1.jpg",
        "alt": "Python Tassel Loafer — Natural — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "navy-croc-penny-loafer",
    "sku": "GL-011-NCPL",
    "name": "Navy Croc Penny Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 78000,
    "colors": [
      {
        "name": "Navy",
        "hex": "#1f2540"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A crocodile-embossed nubuck penny loafer in deep navy. Soft to the touch with a defined apron toe, built to be worn from boardroom to dinner.",
    "tags": [
      "loafer",
      "croc",
      "nubuck",
      "penny",
      "navy"
    ],
    "images": [
      {
        "url": "/products/navy-croc-penny-loafer-1.jpg",
        "alt": "Navy Croc Penny Loafer — view 1"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "burgundy-croc-tassel-loafer",
    "sku": "GL-012-BCTL",
    "name": "Burgundy Croc Tassel Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 75000,
    "colors": [
      {
        "name": "Burgundy",
        "hex": "#4a1f2a"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Croc-embossed leather in a rich burgundy with a hand-tied black leather tassel and tan leather lining stamped with the Ganik Leathers mark.",
    "tags": [
      "loafer",
      "croc",
      "tassel",
      "burgundy"
    ],
    "images": [
      {
        "url": "/products/burgundy-croc-tassel-loafer-1.jpg",
        "alt": "Burgundy Croc Tassel Loafer — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "black-python-tassel-loafer",
    "sku": "GL-013-BPTL",
    "name": "Black Python Tassel Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 75000,
    "colors": [
      {
        "name": "Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Subtle python embossing in tonal black with a patent-leather tassel. Understated, sharp and finished with a tan leather lining.",
    "tags": [
      "loafer",
      "python",
      "tassel",
      "black"
    ],
    "images": [
      {
        "url": "/products/black-python-tassel-loafer-1.jpg",
        "alt": "Black Python Tassel Loafer — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "noir-lizard-tassel-loafer",
    "sku": "GL-014-NLTL",
    "name": "Noir Lizard Tassel Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 72000,
    "colors": [
      {
        "name": "Noir",
        "hex": "#1c1c1e"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Fine lizard-embossed leather in noir with a twin tassel and glove-soft leather lining. A refined everyday dress loafer.",
    "tags": [
      "loafer",
      "lizard",
      "tassel",
      "black"
    ],
    "images": [
      {
        "url": "/products/noir-lizard-tassel-loafer-1.jpg",
        "alt": "Noir Lizard Tassel Loafer — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "bronze-lizard-tassel-loafer",
    "sku": "GL-015-BLTL",
    "name": "Bronze Lizard Tassel Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 72000,
    "colors": [
      {
        "name": "Bronze",
        "hex": "#5b4d3a"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A shimmering bronze lizard-embossed finish with a black tassel and grosgrain-bound collar. Shown on cedar shoe trees.",
    "tags": [
      "loafer",
      "lizard",
      "tassel",
      "bronze"
    ],
    "images": [
      {
        "url": "/products/bronze-lizard-tassel-loafer-1.jpg",
        "alt": "Bronze Lizard Tassel Loafer — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "chocolate-lizard-tassel-loafer",
    "sku": "GL-016-CLTL",
    "name": "Chocolate Lizard Tassel Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 72000,
    "colors": [
      {
        "name": "Chocolate",
        "hex": "#3b2218"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Deep chocolate lizard-embossed leather with contrast tan tassels and a tan leather lining. Warm, rich and unmistakably Ganik.",
    "tags": [
      "loafer",
      "lizard",
      "tassel",
      "brown"
    ],
    "images": [
      {
        "url": "/products/chocolate-lizard-tassel-loafer-1.jpg",
        "alt": "Chocolate Lizard Tassel Loafer — view 1"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "crimson-snake-tassel-loafer",
    "sku": "GL-017-CSTL",
    "name": "Crimson Snake Tassel Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 75000,
    "colors": [
      {
        "name": "Crimson",
        "hex": "#b3261e"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A show-stopping crimson snake-embossed loafer with a hand-knotted tassel, black piping and a slim black sole.",
    "tags": [
      "loafer",
      "snake",
      "tassel",
      "red"
    ],
    "images": [
      {
        "url": "/products/crimson-snake-tassel-loafer-1.jpg",
        "alt": "Crimson Snake Tassel Loafer — view 1"
      },
      {
        "url": "/products/crimson-snake-tassel-loafer-2.jpg",
        "alt": "Crimson Snake Tassel Loafer — view 2"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "leopard-croc-penny-loafer",
    "sku": "GL-018-LCPL",
    "name": "Leopard Croc Penny Loafer",
    "category": "loafers",
    "collection": "exotic-skins",
    "price": 85000,
    "colors": [
      {
        "name": "Leopard",
        "hex": "#c8892f"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Leopard-print calf-hair vamp framed by croc-embossed nubuck. A bold, collectible penny loafer for those who like to be noticed.",
    "tags": [
      "loafer",
      "leopard",
      "calf-hair",
      "croc",
      "penny"
    ],
    "images": [
      {
        "url": "/products/leopard-croc-penny-loafer-1.jpg",
        "alt": "Leopard Croc Penny Loafer — view 1"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "black-suede-venetian-slipper",
    "sku": "GL-019-BSVS",
    "name": "Black Suede Venetian Slipper",
    "category": "loafers",
    "collection": "the-suede-edit",
    "price": 52000,
    "colors": [
      {
        "name": "Midnight Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A pure, plain-front slipper in black suede with grosgrain piping. Minimal and formal enough for black-tie, soft enough for everyday.",
    "tags": [
      "loafer",
      "suede",
      "slipper",
      "black"
    ],
    "images": [
      {
        "url": "/products/black-suede-venetian-slipper-1.jpg",
        "alt": "Black Suede Venetian Slipper — view 1"
      },
      {
        "url": "/products/black-suede-venetian-slipper-2.jpg",
        "alt": "Black Suede Venetian Slipper — view 2"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "royal-crest-velvet-loafer-navy",
    "sku": "GL-020-RCVL",
    "name": "Royal Crest Velvet Loafer — Navy",
    "category": "loafers",
    "collection": "statement-pieces",
    "price": 90000,
    "colors": [
      {
        "name": "Royal Navy",
        "hex": "#14213d"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Navy velvet slip-on with a hand-embroidered gold crest and bee emblem. Cream leather lining and a slim black sole — made for weddings, galas and Sundays.",
    "tags": [
      "loafer",
      "velvet",
      "crest",
      "embroidered",
      "navy"
    ],
    "images": [
      {
        "url": "/products/royal-crest-velvet-loafer-navy-1.jpg",
        "alt": "Royal Crest Velvet Loafer — Navy — view 1"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "christus-victor-crest-velvet-loafer",
    "sku": "GL-021-CVCV",
    "name": "Christus Victor Crest Velvet Loafer",
    "category": "loafers",
    "collection": "statement-pieces",
    "price": 90000,
    "colors": [
      {
        "name": "Royal Blue",
        "hex": "#1c3a73"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Royal blue velvet slip-on with an embroidered Christus Victor crest. Black grosgrain trim, leather lining and a made-to-order finish.",
    "tags": [
      "loafer",
      "velvet",
      "crest",
      "embroidered",
      "blue"
    ],
    "images": [
      {
        "url": "/products/christus-victor-crest-velvet-loafer-1.jpg",
        "alt": "Christus Victor Crest Velvet Loafer — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "white-horsebit-mule",
    "sku": "GL-022-WHM",
    "name": "White Horsebit Mule",
    "category": "mules-slippers",
    "collection": "statement-pieces",
    "price": 48000,
    "colors": [
      {
        "name": "White",
        "hex": "#f5f5f2"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A backless leather mule in crisp white with a gold-tone horsebit. Smooth leather upper, black leather insole stamped with the Ganik Leathers mark.",
    "tags": [
      "mule",
      "leather",
      "horsebit",
      "white"
    ],
    "images": [
      {
        "url": "/products/white-horsebit-mule-1.jpg",
        "alt": "White Horsebit Mule — view 1"
      },
      {
        "url": "/products/white-horsebit-mule-2.jpg",
        "alt": "White Horsebit Mule — view 2"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "tan-brogue-horsebit-mule",
    "sku": "GL-023-TBHM",
    "name": "Tan Brogue Horsebit Mule",
    "category": "mules-slippers",
    "collection": "statement-pieces",
    "price": 52000,
    "colors": [
      {
        "name": "Cognac Tan",
        "hex": "#b8672a"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A brogue-style mule in cognac suede with a lizard-embossed medallion and a gold-tone horsebit. Cushioned leather footbed.",
    "tags": [
      "mule",
      "suede",
      "lizard",
      "brogue",
      "horsebit"
    ],
    "images": [
      {
        "url": "/products/tan-brogue-horsebit-mule-1.jpg",
        "alt": "Tan Brogue Horsebit Mule — view 1"
      },
      {
        "url": "/products/tan-brogue-horsebit-mule-2.jpg",
        "alt": "Tan Brogue Horsebit Mule — view 2"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "navy-woven-babouche-slipper",
    "sku": "GL-024-NWBS",
    "name": "Navy Woven Babouche Slipper",
    "category": "mules-slippers",
    "collection": "slides-sandals",
    "price": 38000,
    "colors": [
      {
        "name": "Navy",
        "hex": "#1f2540"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A closed-toe babouche slipper in woven navy leather with contrast blue stitching and a stamped leather footbed. Easy luxury for home and travel.",
    "tags": [
      "slipper",
      "babouche",
      "woven",
      "navy"
    ],
    "images": [
      {
        "url": "/products/navy-woven-babouche-slipper-1.jpg",
        "alt": "Navy Woven Babouche Slipper — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "brown-woven-babouche-slipper",
    "sku": "GL-025-BWBS",
    "name": "Brown Woven Babouche Slipper",
    "category": "mules-slippers",
    "collection": "slides-sandals",
    "price": 38000,
    "colors": [
      {
        "name": "Brown",
        "hex": "#5a3a28"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Woven brown leather babouche with black piping and a stamped leather footbed. Soft, supple and effortless.",
    "tags": [
      "slipper",
      "babouche",
      "woven",
      "brown"
    ],
    "images": [
      {
        "url": "/products/brown-woven-babouche-slipper-1.jpg",
        "alt": "Brown Woven Babouche Slipper — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "black-croc-babouche-slipper",
    "sku": "GL-026-BCBS",
    "name": "Black Croc Babouche Slipper",
    "category": "mules-slippers",
    "collection": "slides-sandals",
    "price": 38000,
    "colors": [
      {
        "name": "Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Crocodile-embossed black leather babouche slipper with contrast stitching and a stamped black leather footbed.",
    "tags": [
      "slipper",
      "babouche",
      "croc",
      "black"
    ],
    "images": [
      {
        "url": "/products/black-croc-babouche-slipper-1.jpg",
        "alt": "Black Croc Babouche Slipper — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "black-leather-babouche-slipper",
    "sku": "GL-027-BLBS",
    "name": "Black Leather Babouche Slipper",
    "category": "mules-slippers",
    "collection": "slides-sandals",
    "price": 38000,
    "colors": [
      {
        "name": "Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Smooth black leather closed-toe slipper with a rounded toe and stamped footbed. Quietly elegant.",
    "tags": [
      "slipper",
      "babouche",
      "leather",
      "black"
    ],
    "images": [
      {
        "url": "/products/black-leather-babouche-slipper-1.jpg",
        "alt": "Black Leather Babouche Slipper — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "lizard-heeled-mule-chocolate",
    "sku": "GL-028-LHMC",
    "name": "Lizard Heeled Mule — Chocolate",
    "category": "mules-slippers",
    "collection": "exotic-skins",
    "price": 45000,
    "colors": [
      {
        "name": "Chocolate",
        "hex": "#3b2218"
      }
    ],
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41"
    ],
    "description": "A square-toe heeled mule with a lizard-embossed chocolate band and a tan leather footbed with zig-zag edge, stamped Ganik Leathers.",
    "tags": [
      "mule",
      "lizard",
      "heel",
      "women"
    ],
    "images": [
      {
        "url": "/products/lizard-heeled-mule-chocolate-1.jpg",
        "alt": "Lizard Heeled Mule — Chocolate — view 1"
      },
      {
        "url": "/products/lizard-heeled-mule-chocolate-2.jpg",
        "alt": "Lizard Heeled Mule — Chocolate — view 2"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "red-woven-cross-slide",
    "sku": "GL-029-RWCS",
    "name": "Red Woven Cross Slide",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 32000,
    "colors": [
      {
        "name": "Wine Red",
        "hex": "#9b1c31"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Cross-strap slide in woven-embossed leather over a cushioned tan leather footbed. Stitched edge, durable sole.",
    "tags": [
      "slide",
      "sandal",
      "woven",
      "red"
    ],
    "images": [
      {
        "url": "/products/red-woven-cross-slide-1.jpg",
        "alt": "Red Woven Cross Slide — view 1"
      },
      {
        "url": "/products/red-woven-cross-slide-2.jpg",
        "alt": "Red Woven Cross Slide — view 2"
      },
      {
        "url": "/products/red-woven-cross-slide-3.jpg",
        "alt": "Red Woven Cross Slide — view 3"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "navy-woven-cross-slide",
    "sku": "GL-030-NWCS",
    "name": "Navy Woven Cross Slide",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 32000,
    "colors": [
      {
        "name": "Navy",
        "hex": "#1f2540"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Cross-strap slide in woven-embossed navy leather with a small black stitched detail and a cushioned tan leather footbed.",
    "tags": [
      "slide",
      "sandal",
      "woven",
      "navy"
    ],
    "images": [
      {
        "url": "/products/navy-woven-cross-slide-1.jpg",
        "alt": "Navy Woven Cross Slide — view 1"
      },
      {
        "url": "/products/navy-woven-cross-slide-2.jpg",
        "alt": "Navy Woven Cross Slide — view 2"
      },
      {
        "url": "/products/navy-woven-cross-slide-3.jpg",
        "alt": "Navy Woven Cross Slide — view 3"
      },
      {
        "url": "/products/navy-woven-cross-slide-4.jpg",
        "alt": "Navy Woven Cross Slide — view 4"
      },
      {
        "url": "/products/navy-woven-cross-slide-5.jpg",
        "alt": "Navy Woven Cross Slide — view 5"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "navy-crest-cross-slide",
    "sku": "GL-031-NCCS",
    "name": "Navy Crest Cross Slide",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 34000,
    "colors": [
      {
        "name": "Navy",
        "hex": "#1f2540"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "The navy woven cross slide with a signature gold geometric Ganik emblem. Cushioned tan leather footbed, hand-stitched edge.",
    "tags": [
      "slide",
      "sandal",
      "woven",
      "navy",
      "emblem"
    ],
    "images": [
      {
        "url": "/products/navy-crest-cross-slide-1.jpg",
        "alt": "Navy Crest Cross Slide — view 1"
      },
      {
        "url": "/products/navy-crest-cross-slide-2.jpg",
        "alt": "Navy Crest Cross Slide — view 2"
      },
      {
        "url": "/products/navy-crest-cross-slide-3.jpg",
        "alt": "Navy Crest Cross Slide — view 3"
      }
    ],
    "isFeatured": true,
    "isNew": true,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "tan-python-band-cross-slide",
    "sku": "GL-032-TPBC",
    "name": "Tan Python-Band Cross Slide",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 34000,
    "colors": [
      {
        "name": "Cognac Tan",
        "hex": "#b8672a"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Tan leather cross-strap slide with a python-print band down the middle and contrast stitching. Leather-lined footbed.",
    "tags": [
      "slide",
      "sandal",
      "python",
      "tan"
    ],
    "images": [
      {
        "url": "/products/tan-python-band-cross-slide-1.jpg",
        "alt": "Tan Python-Band Cross Slide — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "black-croc-strap-slide",
    "sku": "GL-033-BCSS",
    "name": "Black Croc Strap Slide",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 32000,
    "colors": [
      {
        "name": "Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A woven multi-strap slide in croc-embossed black leather on a cushioned tan footbed stamped with the Ganik Leathers mark.",
    "tags": [
      "slide",
      "sandal",
      "croc",
      "black"
    ],
    "images": [
      {
        "url": "/products/black-croc-strap-slide-1.jpg",
        "alt": "Black Croc Strap Slide — view 1"
      },
      {
        "url": "/products/black-croc-strap-slide-2.jpg",
        "alt": "Black Croc Strap Slide — view 2"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "navy-horsebit-slide",
    "sku": "GL-034-NHS",
    "name": "Navy Horsebit Slide",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 34000,
    "colors": [
      {
        "name": "Navy",
        "hex": "#1f2540"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A woven navy leather slide with a gold-tone horsebit across the vamp and contrast cream stitching. Black leather footbed.",
    "tags": [
      "slide",
      "sandal",
      "horsebit",
      "navy"
    ],
    "images": [
      {
        "url": "/products/navy-horsebit-slide-1.jpg",
        "alt": "Navy Horsebit Slide — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "gilded-pool-slide",
    "sku": "GL-035-GPS",
    "name": "Gilded Pool Slide",
    "category": "slides-sandals",
    "collection": "statement-pieces",
    "price": 28000,
    "colors": [
      {
        "name": "Gold",
        "hex": "#c9a96e"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A mirror-gold metallic band over a plush brown moulded footbed. Poolside luxury with a touch of shine.",
    "tags": [
      "slide",
      "metallic",
      "gold",
      "pool"
    ],
    "images": [
      {
        "url": "/products/gilded-pool-slide-1.jpg",
        "alt": "Gilded Pool Slide — view 1"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "woven-leather-flip-flop-brown",
    "sku": "GL-036-WLFF",
    "name": "Woven Leather Flip-Flop — Brown",
    "category": "flip-flops",
    "collection": "slides-sandals",
    "price": 25000,
    "colors": [
      {
        "name": "Brown",
        "hex": "#5a3a28"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A slim braided-leather thong on a cushioned leather footbed with stitched edge. Simple, soft and made to last the season.",
    "tags": [
      "flip-flop",
      "thong",
      "woven",
      "brown"
    ],
    "images": [
      {
        "url": "/products/woven-leather-flip-flop-brown-1.jpg",
        "alt": "Woven Leather Flip-Flop — Brown — view 1"
      },
      {
        "url": "/products/woven-leather-flip-flop-brown-2.jpg",
        "alt": "Woven Leather Flip-Flop — Brown — view 2"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "suede-strap-flip-flop-black",
    "sku": "GL-037-SSFF",
    "name": "Suede-Strap Flip-Flop — Black",
    "category": "flip-flops",
    "collection": "slides-sandals",
    "price": 25000,
    "colors": [
      {
        "name": "Midnight Black",
        "hex": "#111111"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Black suede straps on a rich tan leather footbed with hand-stitched edge. A relaxed everyday classic.",
    "tags": [
      "flip-flop",
      "thong",
      "suede",
      "black"
    ],
    "images": [
      {
        "url": "/products/suede-strap-flip-flop-black-1.jpg",
        "alt": "Suede-Strap Flip-Flop — Black — view 1"
      },
      {
        "url": "/products/suede-strap-flip-flop-black-2.jpg",
        "alt": "Suede-Strap Flip-Flop — Black — view 2"
      },
      {
        "url": "/products/suede-strap-flip-flop-black-3.jpg",
        "alt": "Suede-Strap Flip-Flop — Black — view 3"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "mosaic-flip-flop-brown",
    "sku": "GL-038-MFFB",
    "name": "Mosaic Flip-Flop — Brown",
    "category": "flip-flops",
    "collection": "slides-sandals",
    "price": 25000,
    "colors": [
      {
        "name": "Brown",
        "hex": "#4a2f22"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "Geometric mosaic-embossed leather straps on a tan leather footbed. Hand-finished with a stitched edge.",
    "tags": [
      "flip-flop",
      "thong",
      "embossed",
      "brown"
    ],
    "images": [
      {
        "url": "/products/mosaic-flip-flop-brown-1.jpg",
        "alt": "Mosaic Flip-Flop — Brown — view 1"
      },
      {
        "url": "/products/mosaic-flip-flop-brown-2.jpg",
        "alt": "Mosaic Flip-Flop — Brown — view 2"
      },
      {
        "url": "/products/mosaic-flip-flop-brown-3.jpg",
        "alt": "Mosaic Flip-Flop — Brown — view 3"
      }
    ],
    "isFeatured": false,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  },
  {
    "slug": "leather-thong-sandal-chocolate",
    "sku": "GL-039-LTSC",
    "name": "Leather Thong Sandal — Chocolate",
    "category": "slides-sandals",
    "collection": "slides-sandals",
    "price": 28000,
    "colors": [
      {
        "name": "Chocolate",
        "hex": "#4a2c22"
      }
    ],
    "sizes": DEFAULT_MEN_SIZES,
    "description": "A full-grain-look chocolate leather thong sandal with X-stitch detailing and a contoured, cushioned leather footbed.",
    "tags": [
      "sandal",
      "thong",
      "leather",
      "brown"
    ],
    "images": [
      {
        "url": "/products/leather-thong-sandal-chocolate-1.jpg",
        "alt": "Leather Thong Sandal — Chocolate — view 1"
      },
      {
        "url": "/products/leather-thong-sandal-chocolate-2.jpg",
        "alt": "Leather Thong Sandal — Chocolate — view 2"
      },
      {
        "url": "/products/leather-thong-sandal-chocolate-3.jpg",
        "alt": "Leather Thong Sandal — Chocolate — view 3"
      }
    ],
    "isFeatured": true,
    "isNew": false,
    "stock": PLACEHOLDER_STOCK_PER_SIZE
  }
]
