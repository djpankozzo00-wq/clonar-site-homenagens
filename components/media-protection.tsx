'use client'

import { useEffect } from 'react'

export function MediaProtection() {
  useEffect(() => {
    const blockMediaMenu = (event: MouseEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest('img, video, audio, picture, canvas')) event.preventDefault()
    }
    const blockMediaDrag = (event: DragEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest('img, video, audio, picture, canvas')) event.preventDefault()
    }
    document.addEventListener('contextmenu', blockMediaMenu, true)
    document.addEventListener('dragstart', blockMediaDrag, true)
    return () => {
      document.removeEventListener('contextmenu', blockMediaMenu, true)
      document.removeEventListener('dragstart', blockMediaDrag, true)
    }
  }, [])
  return null
}
