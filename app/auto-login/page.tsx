'use client'

import { useEffect, useState } from 'react'
import { useSignIn } from '@clerk/nextjs'
import { useRouter, useSearchParams } from 'next/navigation'

export default function AutoLoginPage() {
  const { isLoaded, signIn, setActive } = useSignIn()
  const router = useRouter()
  const params = useSearchParams()
  const [msg, setMsg] = useState('Entrando...')

  useEffect(() => {
    if (!isLoaded || !signIn) return
    const token = params.get('token')
    if (!token) { setMsg('Token ausente.'); return }
    ;(async () => {
      try {
        const res = await signIn.create({ strategy: 'ticket', ticket: token })
        if (res.status === 'complete' && res.createdSessionId) {
          await setActive({ session: res.createdSessionId })
          router.replace('/admin')
        } else {
          setMsg('Status: ' + res.status)
        }
      } catch (e: unknown) {
        setMsg('Erro: ' + (e instanceof Error ? e.message : String(e)))
      }
    })()
  }, [isLoaded, signIn, setActive, params, router])

  return (
    <main style={{ padding: 40, fontFamily: 'system-ui', textAlign: 'center' }}>
      <h1>Login automático</h1>
      <p>{msg}</p>
    </main>
  )
}
