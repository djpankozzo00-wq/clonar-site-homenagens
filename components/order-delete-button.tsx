'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function OrderDeleteButton({ orderId, plan }: { orderId: string; plan: string }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function deleteOrder() {
    if (!window.confirm(`Apagar o pedido "${plan}"? A foto enviada também será removida. Esta ação não pode ser desfeita.`)) return
    setIsDeleting(true)
    setErrorMessage('')
    try {
      const response = await fetch(`/api/orders/${orderId}`, { method: 'DELETE' })
      if (!response.ok) throw new Error(`Status ${response.status}`)
      router.refresh()
    } catch {
      setErrorMessage('Não foi possível apagar o pedido. Tente novamente.')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <button className="back-button" type="button" onClick={deleteOrder} disabled={isDeleting} aria-label={`Apagar pedido: ${plan}`}>
        {isDeleting ? 'Apagando...' : 'Apagar pedido'}
      </button>
      {errorMessage && <p role="alert">{errorMessage}</p>}
    </>
  )
}
