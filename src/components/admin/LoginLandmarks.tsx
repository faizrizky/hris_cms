'use client'
import { useEffect } from 'react'

/** Payload's login view has no main landmark and no level-one heading; screen readers need both. */
export function LoginLandmarks() {
  useEffect(() => {
    document.querySelector('.template-minimal')?.setAttribute('role', 'main')
  }, [])
  return (
    <h1
      style={{
        position: 'absolute',
        width: 1,
        height: 1,
        overflow: 'hidden',
        clipPath: 'inset(50%)',
      }}
    >
      Masuk ke CMS Sigi
    </h1>
  )
}
