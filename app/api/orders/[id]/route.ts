import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { tributeOrders } from '@/lib/db/schema'
import { del } from '@vercel/blob'
import { and, eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: request.headers })
  const ownerEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!session?.user || !ownerEmail || session.user.email.toLowerCase() !== ownerEmail) return new NextResponse(null, { status: 401 })
  const { id } = await params
  if (!uuidPattern.test(id)) return new NextResponse(null, { status: 404 })
  const [deletedOrder] = await db
    .delete(tributeOrders)
    .where(and(eq(tributeOrders.id, id), eq(tributeOrders.ownerEmail, ownerEmail)))
    .returning({ photoPath: tributeOrders.photoPath })
  if (!deletedOrder) return new NextResponse(null, { status: 404 })
  await del(deletedOrder.photoPath).catch(error => console.error('Falha ao apagar foto do pedido:', error))
  return new NextResponse(null, { status: 204 })
}
