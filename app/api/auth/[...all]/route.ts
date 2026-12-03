import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { toNextJsHandler } from 'better-auth/next-js'
import { NextResponse } from 'next/server'

const handler = toNextJsHandler(auth)

export async function GET(request: Request) {
  if (!['/api/auth/get-session'].includes(new URL(request.url).pathname)) return new NextResponse(null, { status: 404 })
  return handler.GET(request)
}

export async function POST(request: Request) {
  const path = new URL(request.url).pathname
  if (!['/api/auth/sign-in/email', '/api/auth/sign-out'].includes(path)) return new NextResponse(null, { status: 404 })
  if (path === '/api/auth/sign-in/email') {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
    const password = process.env.ADMIN_PASSWORD
    if (!email || !password || password.length < 12) return NextResponse.json({ error: 'Acesso ainda não configurado.' }, { status: 503 })
    try {
      const existing = await db.select({ id: user.id }).from(user).where(eq(user.email, email)).limit(1)
      if (!existing.length) await auth.api.signUpEmail({ body: { name: 'Administrador', email, password } })
    } catch (error) {
      console.error('Falha ao preparar acesso administrativo:', error)
      return NextResponse.json({ error: 'Não foi possível acessar o painel.' }, { status: 500 })
    }
  }
  return handler.POST(request)
}
