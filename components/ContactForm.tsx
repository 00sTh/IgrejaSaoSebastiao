'use client'

import { FormEvent, useState } from 'react'

type Status = { type: 'success' | 'error'; message: string } | null

export default function ContactForm() {
  const [status, setStatus] = useState<Status>(null)
  const [sending, setSending] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setSending(true)
    setStatus(null)

    try {
      const response = await fetch('/api/enviar-mensagem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      })
      const result = (await response.json()) as { status: 'success' | 'error'; message: string }
      setStatus({ type: result.status, message: result.message })
      if (result.status === 'success') form.reset()
    } catch {
      setStatus({ type: 'error', message: 'Erro ao enviar. Tente novamente.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="simple-contact-form" onSubmit={onSubmit}>
      <div className="honeypot" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-group">
        <label htmlFor="contact-nome">Nome:</label>
        <input type="text" id="contact-nome" name="nome" required minLength={3} maxLength={100} />
      </div>
      <div className="form-group">
        <label htmlFor="contact-email">E-mail:</label>
        <input type="email" id="contact-email" name="email" required maxLength={254} />
      </div>
      <div className="form-group">
        <label htmlFor="contact-mensagem">Mensagem:</label>
        <textarea id="contact-mensagem" name="mensagem" rows={5} required minLength={10} maxLength={2000} />
      </div>
      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending ? 'Enviando...' : 'Enviar Mensagem'}
      </button>
      {status && <div className={`contact-form-message ${status.type}`}>{status.message}</div>}
    </form>
  )
}
