import nodemailer from 'nodemailer'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function createTransport() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null

  const port = Number(process.env.SMTP_PORT || 587)
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })
}

export async function sendNewMessageNotification(
  nome: string,
  email: string,
  mensagem: string,
): Promise<boolean> {
  const transporter = createTransport()
  if (!transporter) return false

  const from = process.env.SMTP_FROM || 'noreply@igrejasaosebastiao.com.br'
  const siteUrl = process.env.SITE_URL || 'http://localhost:3000'
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#333;max-width:600px;margin:auto;padding:20px">
      <h2 style="color:#861F28">Nova mensagem recebida</h2>
      <p><strong>Nome:</strong> ${escapeHtml(nome)}</p>
      <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
      <p><strong>Mensagem:</strong><br>${escapeHtml(mensagem)}</p>
      <a href="${escapeHtml(siteUrl)}/admin/mensagens" style="display:inline-block;background:#861F28;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none">Ver no painel admin</a>
    </div>`

  try {
    await transporter.sendMail({
      from,
      to: from,
      subject: `Nova mensagem de ${nome} - Igreja São Sebastião`,
      html,
    })
    return true
  } catch {
    return false
  }
}

export async function sendReplyEmail(
  to: string,
  nome: string,
  mensagemOriginal: string,
  resposta: string,
): Promise<boolean> {
  const transporter = createTransport()
  if (!transporter) return false

  const from = process.env.SMTP_FROM || 'noreply@igrejasaosebastiao.com.br'
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#333;max-width:600px;margin:auto;padding:20px">
      <h2 style="color:#861F28">Igreja São Sebastião</h2>
      <p>Olá <strong>${escapeHtml(nome)}</strong>,</p>
      <p>Obrigado por entrar em contato conosco.</p>
      <div style="background:#f5f5f5;padding:15px;border-radius:8px;margin:20px 0">
        <p><strong>Sua mensagem:</strong></p>
        <p><em>${escapeHtml(mensagemOriginal)}</em></p>
      </div>
      <div style="background:#fbf3e6;padding:15px;border-left:4px solid #861F28">
        <p><strong>Nossa resposta:</strong></p>
        <p>${escapeHtml(resposta)}</p>
      </div>
    </div>`

  try {
    await transporter.sendMail({
      from,
      to,
      subject: 'Re: Contato - Igreja São Sebastião',
      html,
    })
    return true
  } catch {
    return false
  }
}
