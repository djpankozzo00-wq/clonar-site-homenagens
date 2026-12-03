'use client'

import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'

export function AdminSignOut() {
  const router = useRouter()
  return <button className="back-button" onClick={async () => { await authClient.signOut(); router.refresh() }}>Sair</button>
}
