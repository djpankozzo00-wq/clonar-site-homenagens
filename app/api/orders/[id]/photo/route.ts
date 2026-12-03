import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { tributeOrders } from '@/lib/db/schema'
import { get } from '@vercel/blob'
import { and, eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: request.headers })
  const ownerEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!session?.user || !ownerEmail || session.user.email.toLowerCase() !== ownerEmail) return new NextResponse(null, { status: 401 })
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return new NextResponse(null, { status: 404 })
  const [order] = await db.select({ photoPath: tributeOrders.photoPath }).from(tributeOrders).where(and(eq(tributeOrders.id, id), eq(tributeOrders.ownerEmail, session.user.email.toLowerCase()))).limit(1)
  if (!order) return new NextResponse(null, { status: 404 })
  const result = await get(order.photoPath, { access: 'private' })
  if (!result || result.statusCode !== 200) return new NextResponse(null, { status: 404 })
  return new NextResponse(result.stream, { headers: { 'Content-Type': result.blob.contentType, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } })
}
