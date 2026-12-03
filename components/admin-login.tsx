'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true); setError('')
    try {
      const result = await authClient.signIn.email({ email, password })
      if (result.error) { setError('Não foi possível entrar. Confira seus dados e a configuração do painel.'); return }
      router.refresh()
    } catch { setError('Não foi possível entrar. Tente novamente.') } finally { setLoading(false) }
  }
  return <main className="admin-main"><div className="admin-card"><p className="eyebrow">ACESSO RESTRITO</p><h1>Painel de pedidos</h1><p>Entre para acompanhar suas homenagens.</p><form onSubmit={submit} className="admin-form"><label htmlFor="email">E-mail</label><input id="email" type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} /><label htmlFor="password">Senha</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} />{error && <p className="error" role="alert">{error}</p>}<button className="next-button" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button></form></div></main>
}
