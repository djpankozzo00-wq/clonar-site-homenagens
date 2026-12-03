import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { tributeOrders } from '@/lib/db/schema'
import { AdminLogin } from '@/components/admin-login'
import { AdminPwaInstall } from '@/components/admin-pwa-install'
import { AdminSignOut } from '@/components/admin-sign-out'
import { OrderDeleteButton } from '@/components/order-delete-button'
import { desc, eq } from 'drizzle-orm'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!session?.user || !adminEmail || session.user.email.toLowerCase() !== adminEmail) return <><AdminPwaInstall /><AdminLogin /></>
  const orders = await db.select().from(tributeOrders).where(eq(tributeOrders.ownerEmail, session.user.email.toLowerCase())).orderBy(desc(tributeOrders.createdAt))
  return <main className="admin-main"><AdminPwaInstall /><div className="admin-heading"><div><p className="eyebrow">ACESSO RESTRITO</p><h1>Pedidos recebidos</h1><p>Confira os pagamentos no seu banco antes de iniciar cada homenagem.</p></div><AdminSignOut /></div><div className="order-list">{orders.length === 0 ? <div className="admin-card">Nenhum pedido recebido ainda.</div> : orders.map(order => <article className="admin-card order" key={order.id}><div className="order-top"><strong>{order.plan}</strong><span className="order-status">Pagamento não confirmado</span></div><p><strong>Valor solicitado:</strong> {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.amountCents / 100)}</p><p><strong>WhatsApp:</strong> {order.whatsapp}</p><p><strong>Homenageado:</strong> {order.relationship}</p><p><strong>Recebido em:</strong> {new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' }).format(order.createdAt)} (horário de Brasília)</p><a href={`/api/orders/${order.id}/photo`} target="_blank" rel="noreferrer">Abrir foto enviada</a><OrderDeleteButton orderId={order.id} plan={order.plan} /></article>)}</div></main>
}
