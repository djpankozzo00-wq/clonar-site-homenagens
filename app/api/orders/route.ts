import { put, del } from '@vercel/blob'
import { db } from '@/lib/db'
import { tributeOrders } from '@/lib/db/schema'
import { NextResponse } from 'next/server'

const prices: Record<string, number> = { 'Homenagem Simples': 3490, 'Homenagem Especial': 5490 }
const relationships = ['Minha mãe', 'Meu pai', 'Meu companheiro ou companheira', 'Meu filho ou filha', 'Meu avô ou minha avó', 'Outro familiar ou amigo']

export async function POST(request: Request) {
  const ownerEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  // ADMIN_PASSWORD is used nowhere in order creation: admin access is handled by Better Auth.
  // Requiring it here prevented valid orders from being created when only the admin email was configured.
  if (!ownerEmail) return NextResponse.json({ error: 'A configuração do administrador está incompleta. Entre em contato com o suporte.' }, { status: 503 })
  if (Number(request.headers.get('content-length') || 0) > 4_300_000) return NextResponse.json({ error: 'A foto deve ter no máximo 4 MB.' }, { status: 413 })
  let photoPath: string | undefined
  try {
    const data = await request.formData()
    const whatsapp = String(data.get('whatsapp') || '').replace(/\\D/g, '')
    const relationship = String(data.get('relationship') || '')
    const plan = String(data.get('plan') || '')
    const photo = data.get('photo')
    if (!/^(?:55)?\\d{10,11}$/.test(whatsapp) || !relationships.includes(relationship) || !Object.hasOwn(prices, plan) || !(photo instanceof File) || photo.size === 0 || photo.size > 4_000_000) return NextResponse.json({ error: 'Confira o WhatsApp, o plano e a foto (máximo de 4 MB).' }, { status: 400 })
    const bytes = new Uint8Array(await photo.slice(0, 12).arrayBuffer())
    const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
    const png = [137, 80, 78, 71, 13, 10, 26, 10].every((b, i) => bytes[i] === b)
    const webp = String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
    if (!jpeg && !png && !webp) return NextResponse.json({ error: 'Envie uma imagem JPG, PNG ou WebP.' }, { status: 400 })
    const extension = jpeg ? 'jpg' : png ? 'png' : 'webp'
    const blob = await put(`tributos/${crypto.randomUUID()}.${extension}`, photo, { access: 'private', contentType: `image/${jpeg ? 'jpeg' : extension}` })
    photoPath = blob.pathname
    await db.insert(tributeOrders).values({ ownerEmail, whatsapp, relationship, plan, amountCents: prices[plan], photoPath, status: 'pendente' })
    return NextResponse.json({ ok: true })
  } catch (error) {
    if (photoPath) await del(photoPath).catch(() => {})
    console.error('Falha ao salvar pedido:', error)
    return NextResponse.json({ error: 'Não foi possível salvar seu pedido. Verifique as configurações do banco de dados e do armazenamento de fotos.' }, { status: 500 })
  }
}
