import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params

        const product = await prisma.product.findFirst({
            where: {
                OR: [{ id }, { slug: id }],
                isPublished: true,
            },
            include: {
                images: { orderBy: { order: 'asc' } },
                collection: true,
                category: { select: { name: true, slug: true } },
                variants: { orderBy: { sizeEU: 'asc' } },
            },
        })

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 })
        }

        // Related products from the same collection
        const related = product.collectionId || product.categoryId
            ? await prisma.product.findMany({
                where: {
                    isPublished: true,
                    id: { not: product.id },
                    OR: [
                        ...(product.collectionId ? [{ collectionId: product.collectionId }] : []),
                        ...(product.categoryId ? [{ categoryId: product.categoryId }] : []),
                    ],
                },
                take: 4,
                include: {
                    images: { orderBy: { order: 'asc' }, take: 2 },
                    collection: { select: { name: true, slug: true } },
                    category: { select: { name: true, slug: true } },
                    variants: {
                        select: { id: true, sizeEU: true, color: true, colorHex: true, stockQty: true, priceModifier: true },
                    },
                },
            })
            : []

        return NextResponse.json({ product, related })
    } catch (error) {
        console.error('[GET /api/products/[id]]', error)
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 })
    }
}
