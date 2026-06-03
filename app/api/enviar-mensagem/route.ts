import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/db'
import { sendNewMessageNotification } from '@/lib/mailer'
import { isRateLimited } from '@/lib/rate-limit'

const blockedDomains = new Set([
  'tempmail.com', 'throwaway.email', 'guerrillamail.com', 'mailinator.com',
  '10minutemail.com', 'yopmail.com', 'temp-mail.org', 'fakeinbox.com', 'trashmail.com',
])

const schema = z.object({
  nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres').max(100),
  email: z.string().trim().email('Email inválido').max(254).refine((email) => {
    const domain = email.split('@')[1]?.toLowerCase()
    return Boolean(domain && !blockedDomains.has(domain))
  }, 'Por favor, informe um email válido.'),
  mensagem: z.string().trim().min(10, 'A mensagem deve ter pelo menos 10 caracteres').max(2000),
  website: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { status: 'error', message: 'Muitas tentativas. Tente novamente em alguns minutos.' },
        { status: 429 },
      )
    }

    const result = schema.safeParse(await request.json())
    if (!result.success) {
      return NextResponse.json(
        { status: 'error', message: result.error.issues[0]?.message || 'Dados inválidos.' },
        { status: 400 },
      )
    }

    const { nome, email, mensagem, website } = result.data
    if (website) {
      return NextResponse.json({ status: 'success', message: 'Mensagem enviada com sucesso! Responderemos em breve.' })
    }

    await prisma.mensagens_contato.create({ data: { nome, email, mensagem } })
    void sendNewMessageNotification(nome, email, mensagem)
    return NextResponse.json({ status: 'success', message: 'Mensagem enviada com sucesso! Responderemos em breve.' })
  } catch (error) {
    console.error('Erro ao enviar mensagem:', error)
    return NextResponse.json(
      { status: 'error', message: 'Erro ao enviar mensagem. Tente novamente.' },
      { status: 500 },
    )
  }
}
