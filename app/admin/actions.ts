'use server'

import { clerkClient } from '@clerk/nextjs/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import sanitizeHtml from 'sanitize-html'
import { z } from 'zod'
import { requireAdmin } from '@/lib/admin-auth'
import { sanitizeRichText, youtubeEmbedUrl } from '@/lib/content'
import { prisma } from '@/lib/db'
import { MediaValidationError, uploadImage } from '@/lib/media'
import { sendReplyEmail } from '@/lib/mailer'

const WEEKDAYS = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
] as const

const CONTENT_FIELDS = [
  'hero_titulo', 'hero_subtitulo', 'hero_botao',
  'sobre_titulo', 'sobre_texto',
  'horarios_titulo', 'missas_titulo', 'confissoes_titulo', 'confissoes_horarios',
  'secretaria_titulo', 'secretaria_horarios', 'secretaria_telefone', 'secretaria_email',
  'galeria_titulo',
  'historia_titulo', 'historia_texto', 'historia_marcos_titulo', 'historia_marcos',
  'localizacao_titulo', 'localizacao_endereco', 'localizacao_telefones',
  'localizacao_email', 'localizacao_mapa',
  'confissao_titulo', 'confissao_texto',
  'contato_titulo', 'contato_subtitulo', 'contato_texto',
  'rodape_texto', 'redes_facebook', 'redes_instagram', 'redes_whatsapp',
] as const

const CONFIG_FIELDS = new Set([
  'site_nome',
  'site_descricao',
  'endereco_completo',
  'mapa_latitude',
  'mapa_longitude',
])

function value(data: FormData, field: string): string {
  return String(data.get(field) ?? '').trim()
}

function plain(data: FormData, field: string): string {
  return sanitizeHtml(value(data, field), { allowedTags: [], allowedAttributes: {} })
}

function numberValue(data: FormData, field: string, fallback = 0): number {
  const parsed = Number.parseInt(value(data, field), 10)
  return Number.isFinite(parsed) ? parsed : fallback
}

function idValue(data: FormData, field = '_id'): number {
  const parsed = Number.parseInt(value(data, field), 10)
  if (!Number.isFinite(parsed)) throw new Error('ID inválido')
  return parsed
}

function checked(data: FormData, field = 'ativo'): boolean {
  return ['on', '1', 'true'].includes(value(data, field))
}

function withMessage(path: string, type: 'sucesso' | 'erro', message: string): string {
  const separator = path.includes('?') ? '&' : '?'
  return `${path}${separator}${type}=${encodeURIComponent(message)}`
}

function fail(path: string, message: string): never {
  redirect(withMessage(path, 'erro', message))
}

function done(path: string, message: string, publicPaths: string[] = []): never {
  revalidatePath(path)
  revalidatePath('/')
  for (const publicPath of publicPaths) revalidatePath(publicPath)
  redirect(withMessage(path, 'sucesso', message))
}

async function optionalImage(data: FormData, path: string): Promise<string | null> {
  const image = data.get('imagem')
  if (!(image instanceof File) || image.size === 0) return null

  try {
    return await uploadImage(image)
  } catch (error) {
    if (error instanceof MediaValidationError) fail(path, error.message)
    throw error
  }
}

export async function saveNoticia(data: FormData) {
  await requireAdmin()
  const id = value(data, '_id') ? idValue(data) : null
  const path = '/admin/noticias'
  const titulo = plain(data, 'titulo')
  const conteudo = sanitizeRichText(value(data, 'conteudo'))

  if (!titulo || !conteudo) fail(path, 'Título e conteúdo são obrigatórios.')

  const image = await optionalImage(data, path)
  const record = {
    titulo,
    subtitulo: plain(data, 'subtitulo') || null,
    conteudo,
    tipo: plain(data, 'tipo') || 'Notícia',
    ...(image ? { imagem_url: image } : {}),
  }

  if (id) await prisma.noticias.update({ where: { id }, data: record })
  else await prisma.noticias.create({ data: record })

  done(path, id ? 'Notícia atualizada.' : 'Notícia criada.', ['/noticias'])
}

export async function deleteNoticia(data: FormData) {
  await requireAdmin()
  await prisma.noticias.delete({ where: { id: idValue(data) } })
  done('/admin/noticias', 'Notícia removida.', ['/noticias'])
}

export async function saveHorario(data: FormData) {
  await requireAdmin()
  const id = value(data, '_id') ? idValue(data) : null
  const path = '/admin/horarios'
  const dia_semana = plain(data, 'dia_semana')
  const horario = plain(data, 'horario')

  if (!dia_semana || !horario) fail(path, 'Dia e horário são obrigatórios.')

  const tipoSelecionado = plain(data, 'tipo') || 'Missa'
  const record = {
    dia_semana,
    horario,
    tipo: tipoSelecionado === 'Outro' ? plain(data, 'tipo_outro') || 'Outro' : tipoSelecionado,
    nome: plain(data, 'nome') || null,
    ativo: checked(data),
  }

  if (id) await prisma.horarios_missas.update({ where: { id }, data: record })
  else await prisma.horarios_missas.create({ data: record })

  done(path, id ? 'Horário atualizado.' : 'Horário criado.', ['/horarios'])
}

export async function deleteHorario(data: FormData) {
  await requireAdmin()
  await prisma.horarios_missas.delete({ where: { id: idValue(data) } })
  done('/admin/horarios', 'Horário removido.', ['/horarios'])
}

export async function addConfissao(data: FormData) {
  await requireAdmin()
  const result = z.object({
    dia_semana: z.enum(WEEKDAYS),
    horario: z.string().regex(/^\d{2}:\d{2}$/, 'Use o formato HH:MM.'),
  }).safeParse({
    dia_semana: plain(data, 'dia_semana'),
    horario: plain(data, 'horario'),
  })

  if (!result.success) fail('/admin/horarios-confissao', result.error.issues[0]?.message ?? 'Dados inválidos.')

  await prisma.horarios_confissao.create({ data: result.data })
  done('/admin/horarios-confissao', 'Horário de confissão criado.', ['/horarios'])
}

export async function toggleConfissao(data: FormData) {
  await requireAdmin()
  const id = idValue(data)
  const record = await prisma.horarios_confissao.findUniqueOrThrow({ where: { id } })
  await prisma.horarios_confissao.update({ where: { id }, data: { ativo: !record.ativo } })
  done('/admin/horarios-confissao', 'Status atualizado.', ['/horarios'])
}

export async function deleteConfissao(data: FormData) {
  await requireAdmin()
  await prisma.horarios_confissao.delete({ where: { id: idValue(data) } })
  done('/admin/horarios-confissao', 'Horário de confissão removido.', ['/horarios'])
}

export async function saveGaleria(data: FormData) {
  await requireAdmin()
  const id = value(data, '_id') ? idValue(data) : null
  const path = '/admin/galeria'
  const titulo = plain(data, 'titulo')
  if (!titulo) fail(path, 'Título é obrigatório.')

  const image = await optionalImage(data, path)
  if (!id && !image) fail(path, 'Imagem é obrigatória para uma nova foto.')

  const record = {
    titulo,
    descricao: plain(data, 'descricao') || null,
    categoria: plain(data, 'categoria') || null,
    ...(image ? { imagem_url: image } : {}),
  }

  if (id) await prisma.galeria.update({ where: { id }, data: record })
  else await prisma.galeria.create({ data: { ...record, imagem_url: image! } })

  done(path, id ? 'Foto atualizada.' : 'Foto adicionada.', ['/galeria'])
}

export async function deleteGaleria(data: FormData) {
  await requireAdmin()
  await prisma.galeria.delete({ where: { id: idValue(data) } })
  done('/admin/galeria', 'Foto removida.', ['/galeria'])
}

export async function saveComunidade(data: FormData) {
  await requireAdmin()
  const id = value(data, '_id') ? idValue(data) : null
  const path = '/admin/comunidades'
  const nome = plain(data, 'nome')
  const bairro = plain(data, 'bairro')
  if (!nome || !bairro) fail(path, 'Nome e bairro são obrigatórios.')

  const image = await optionalImage(data, path)
  const record = {
    nome,
    bairro,
    descricao: plain(data, 'descricao') || null,
    endereco: plain(data, 'endereco') || null,
    mapa_url: plain(data, 'mapa_url') || null,
    conteudo_extra: sanitizeRichText(value(data, 'conteudo_extra')) || null,
    ativo: checked(data),
    ordem: numberValue(data, 'ordem'),
    ...(image ? { imagem_url: image } : {}),
  }

  if (id) await prisma.comunidades.update({ where: { id }, data: record })
  else await prisma.comunidades.create({ data: record })

  done(path, id ? 'Comunidade atualizada.' : 'Comunidade criada.', ['/comunidades'])
}

export async function deleteComunidade(data: FormData) {
  await requireAdmin()
  await prisma.comunidades.delete({ where: { id: idValue(data) } })
  done('/admin/comunidades', 'Comunidade removida.', ['/comunidades'])
}

export async function addComunidadeHorario(data: FormData) {
  await requireAdmin()
  const comunidade_id = idValue(data, 'comunidade_id')
  const horario = plain(data, 'horario')
  if (!horario) fail('/admin/comunidades', 'Horário é obrigatório.')

  await prisma.comunidade_horarios.create({
    data: {
      comunidade_id,
      tipo: plain(data, 'tipo') || 'missa',
      titulo: plain(data, 'titulo') || null,
      dia_semana: plain(data, 'dia_semana') || null,
      horario,
      descricao: plain(data, 'descricao_horario') || null,
    },
  })
  done('/admin/comunidades', 'Horário da comunidade adicionado.', ['/comunidades'])
}

export async function deleteComunidadeHorario(data: FormData) {
  await requireAdmin()
  await prisma.comunidade_horarios.delete({ where: { id: idValue(data) } })
  done('/admin/comunidades', 'Horário da comunidade removido.', ['/comunidades'])
}

export async function saveSanto(data: FormData) {
  await requireAdmin()
  const id = value(data, '_id') ? idValue(data) : null
  const path = '/admin/santos'
  const nome = plain(data, 'nome')
  const categoria = plain(data, 'categoria') || 'outros'

  if (!nome) fail(path, 'Nome é obrigatório.')
  if (!['jovem', 'padroeiro', 'outros'].includes(categoria)) fail(path, 'Categoria inválida.')

  const image = await optionalImage(data, path)
  const record = {
    nome,
    descricao: plain(data, 'descricao') || null,
    categoria,
    dia_festa: plain(data, 'dia_festa') || null,
    ativo: checked(data),
    ordem: numberValue(data, 'ordem'),
    ...(image ? { imagem_url: image } : {}),
  }

  if (id) await prisma.santos.update({ where: { id }, data: record })
  else await prisma.santos.create({ data: record })

  done(path, id ? 'Santo atualizado.' : 'Santo criado.', ['/santos'])
}

export async function deleteSanto(data: FormData) {
  await requireAdmin()
  await prisma.santos.delete({ where: { id: idValue(data) } })
  done('/admin/santos', 'Santo removido.', ['/santos'])
}

export async function saveVideo(data: FormData) {
  await requireAdmin()
  const id = value(data, '_id') ? idValue(data) : null
  const path = '/admin/videos'
  const titulo = plain(data, 'titulo')
  const embedUrl = youtubeEmbedUrl(value(data, 'url_youtube'))

  if (titulo.length < 2) fail(path, 'Título é obrigatório.')
  if (!embedUrl) fail(path, 'Informe uma URL válida do YouTube.')

  const record = {
    titulo,
    url_youtube: embedUrl,
    descricao: plain(data, 'descricao') || null,
    ordem: numberValue(data, 'ordem'),
  }

  if (id) await prisma.videos.update({ where: { id }, data: record })
  else await prisma.videos.create({ data: record })

  done(path, id ? 'Vídeo atualizado.' : 'Vídeo criado.', ['/videos'])
}

export async function toggleVideo(data: FormData) {
  await requireAdmin()
  const id = idValue(data)
  const record = await prisma.videos.findUniqueOrThrow({ where: { id } })
  await prisma.videos.update({ where: { id }, data: { ativo: !record.ativo } })
  done('/admin/videos', 'Status atualizado.', ['/videos'])
}

export async function deleteVideo(data: FormData) {
  await requireAdmin()
  await prisma.videos.delete({ where: { id: idValue(data) } })
  done('/admin/videos', 'Vídeo removido.', ['/videos'])
}

export async function markMessageRead(data: FormData) {
  await requireAdmin()
  await prisma.mensagens_contato.update({ where: { id: idValue(data) }, data: { lida: true } })
  done('/admin/mensagens', 'Mensagem marcada como lida.')
}

export async function markAllMessagesRead() {
  await requireAdmin()
  await prisma.mensagens_contato.updateMany({ where: { lida: false }, data: { lida: true } })
  done('/admin/mensagens', 'Todas as mensagens foram marcadas como lidas.')
}

export async function deleteMessage(data: FormData) {
  await requireAdmin()
  await prisma.mensagens_contato.delete({ where: { id: idValue(data) } })
  done('/admin/mensagens', 'Mensagem removida.')
}

export async function replyMessage(data: FormData) {
  await requireAdmin()
  const id = idValue(data)
  const resposta = plain(data, 'resposta')
  if (!resposta) fail('/admin/mensagens', 'A resposta não pode estar vazia.')

  const mensagem = await prisma.mensagens_contato.findUniqueOrThrow({ where: { id } })
  await prisma.mensagens_contato.update({
    where: { id },
    data: { resposta, data_resposta: new Date(), lida: true },
  })

  const sent = await sendReplyEmail(mensagem.email, mensagem.nome, mensagem.mensagem, resposta)
  done('/admin/mensagens', sent ? 'Resposta salva e enviada por e-mail.' : 'Resposta salva. SMTP não enviou o e-mail.')
}

export async function saveInfo(data: FormData) {
  await requireAdmin()
  const id = idValue(data)
  const titulo = sanitizeRichText(value(data, 'titulo'))
  const conteudo = sanitizeRichText(value(data, 'conteudo'))
  if (!titulo || !conteudo) fail('/admin/informacoes', 'Título e conteúdo são obrigatórios.')

  await prisma.paroquia_info.update({
    where: { id },
    data: { titulo, conteudo, ordem: numberValue(data, 'ordem') },
  })
  done('/admin/informacoes', 'Informação atualizada.')
}

export async function saveSiteContent(data: FormData) {
  await requireAdmin()
  for (const field of CONTENT_FIELDS) {
    const content = sanitizeRichText(value(data, field))
    await prisma.paroquia_info.upsert({
      where: { secao: field },
      create: { secao: field, titulo: content, conteudo: content },
      update: { titulo: content, conteudo: content },
    })
  }
  done('/admin/conteudo-site', 'Conteúdo do site atualizado.')
}

export async function saveSettings(data: FormData) {
  await requireAdmin()
  for (const [field, rawValue] of data.entries()) {
    if (!CONFIG_FIELDS.has(field)) continue
    await prisma.configuracoes.upsert({
      where: { chave: field },
      create: { chave: field, valor: plain(data, field) },
      update: { valor: plain(data, field) },
    })
    void rawValue
  }
  done('/admin/configuracoes', 'Configurações atualizadas.')
}

export async function saveContact(data: FormData) {
  await requireAdmin()
  const id = idValue(data)
  await prisma.contatos.update({
    where: { id },
    data: {
      tipo: plain(data, 'tipo'),
      valor: plain(data, 'valor'),
      icone: plain(data, 'icone') || null,
    },
  })
  done('/admin/configuracoes', 'Contato atualizado.')
}

export async function setAdminRole(data: FormData) {
  await requireAdmin()
  const email = value(data, 'email')
  const action = value(data, 'acao')
  const path = '/admin/usuarios'

  if (!email || !['adicionar', 'remover'].includes(action)) fail(path, 'Dados inválidos.')

  const client = await clerkClient()
  const result = await client.users.getUserList({ emailAddress: [email], limit: 1 })
  const user = result.data[0]
  if (!user) fail(path, `Usuário "${email}" não encontrado no Clerk.`)

  await client.users.updateUserMetadata(user.id, {
    publicMetadata: { ...user.publicMetadata, role: action === 'adicionar' ? 'admin' : null },
  })
  done(path, action === 'adicionar' ? 'Administrador adicionado.' : 'Administrador removido.')
}

export async function uploadStandaloneImage(data: FormData) {
  await requireAdmin()
  const path = '/admin/imagens-site'
  const image = await optionalImage(data, path)
  if (!image) fail(path, 'Selecione uma imagem.')

  revalidatePath(path)
  redirect(`${withMessage(path, 'sucesso', 'Imagem enviada para o Cloudinary.')}&url=${encodeURIComponent(image)}`)
}
