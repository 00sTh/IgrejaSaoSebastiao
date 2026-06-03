'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSignIn } from '@clerk/nextjs'
import { useRouter, useSearchParams } from 'next/navigation'

function AutoLoginInner() {
  const { signIn } = useSignIn()
  const router = useRouter()
  const params = useSearchParams()
  const [msg, setMsg] = useState('Entrando...')

  useEffect(() => {
    if (!signIn) return
    const token = params.get('token')
    if (!token) { setMsg('Token ausente.'); return }
    ;(async () => {
      const res = await signIn.ticket({ ticket: token })
      if (res.error) { setMsg('Erro: ' + res.error.message); return }
      const fin = await signIn.finalize()
      if (fin.error) { setMsg('Erro ao finalizar: ' + fin.error.message); return }
      router.replace('/admin')
    })()
  }, [signIn, params, router])

  return (
    <>
      <h1>Login automático</h1>
      <p>{msg}</p>
    </>
  )
}

export default function AutoLoginPage() {
  return (
    <main style={{ padding: 40, fontFamily: 'system-ui', textAlign: 'center' }}>
      <Suspense fallback={<p>Carregando...</p>}>
        <AutoLoginInner />
      </Suspense>
    </main>
  )
}
