/**
 * Non-destructive catalogue import.
 *
 * Loads the Ganik Leathers launch catalogue (src/data/catalogue.ts) into the
 * database so cart, checkout, stock and the admin panel work for these products.
 *
 *   npm run db:seed:catalogue                    # create anything that is missing
 *   npm run db:seed:catalogue -- --refresh       # also overwrite name/description/images/prices of existing slugs
 *   npm run db:seed:catalogue -- --unpublish-demo  # hide the old demo products (SKUs starting "BG-")
 *
 * Unlike prisma/seed.ts this NEVER deletes orders, customers or existing products.
 * Prices and stock come from the placeholders in src/data/catalogue.ts — review first.
 */
import { PrismaClient } from '@prisma/client'
import {
    CATALOGUE_CATEGORIES,
    CATALOGUE_COLLECTIONS,
    CATALOGUE_PRODUCTS,
} from '../src/data/catalogue'

const prisma = new PrismaClient()
const refresh = process.argv.includes('--refresh')
const unpublishDemo = process.argv.includes('--unpublish-demo')

async function main() {
    console.log(`🌱 Importing Ganik Leathers catalogue (${CATALOGUE_PRODUCTS.length} products)${refresh ? ' [refresh]' : ''}\n`)

    const categoryIds: Record<string, string> = {}
    for (const c of CATALOGUE_CATEGORIES) {
        const row = await prisma.category.upsert({
            where: { slug: c.slug },
            update: refresh ? { name: c.name, description: c.description, imageUrl: c.imageUrl } : {},
            create: { name: c.name, slug: c.slug, description: c.description, imageUrl: c.imageUrl },
        })
        categoryIds[c.slug] = row.id
    }

    const collectionIds: Record<string, string> = {}
    for (const c of CATALOGUE_COLLECTIONS) {
        const row = await prisma.collection.upsert({
            where: { slug: c.slug },
            update: refresh ? { name: c.name, description: c.description, imageUrl: c.imageUrl } : {},
            create: { name: c.name, slug: c.slug, description: c.description, imageUrl: c.imageUrl },
        })
        collectionIds[c.slug] = row.id
    }

    let created = 0
    let updated = 0
    let skipped = 0

    for (const [index, p] of CATALOGUE_PRODUCTS.entries()) {
        const existing = await prisma.product.findUnique({ where: { slug: p.slug }, select: { id: true } })
        const fields = {
            name: p.name,
            description: p.description,
            price: p.price,
            categoryId: categoryIds[p.category],
            collectionId: collectionIds[p.collection],
            tags: p.isNew ? [...p.tags, 'new'] : p.tags,
            isPublished: true,
            isFeatured: p.isFeatured,
            collectionSortOrder: index,
            categorySortOrder: index,
        }

        if (existing && !refresh) {
            skipped++
            continue
        }

        if (existing) {
            await prisma.product.update({ where: { id: existing.id }, data: fields })
            await prisma.productImage.deleteMany({ where: { productId: existing.id } })
            await prisma.productImage.createMany({
                data: p.images.map((img, i) => ({ productId: existing.id, url: img.url, altText: img.alt, isMain: i === 0, order: i })),
            })
            updated++
            continue
        }

        await prisma.product.create({
            data: {
                ...fields,
                slug: p.slug,
                sku: p.sku,
                images: {
                    create: p.images.map((img, i) => ({ url: img.url, altText: img.alt, isMain: i === 0, order: i })),
                },
                variants: {
                    create: p.sizes.flatMap((size) =>
                        p.colors.map((c) => ({ sizeEU: size, color: c.name, colorHex: c.hex, stockQty: p.stock }))
                    ),
                },
            },
        })
        created++
    }

    console.log(`✅ Products: ${created} created, ${updated} updated, ${skipped} already present`)

    if (unpublishDemo) {
        const res = await prisma.product.updateMany({
            where: { sku: { startsWith: 'BG-' } },
            data: { isPublished: false, isFeatured: false },
        })
        console.log(`🙈 Unpublished ${res.count} demo products`)
    }
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
