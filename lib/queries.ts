import { prisma } from './db'

export type ParoquiaInfo = { titulo: string; conteudo: string }

/** Retorna paroquia_info como mapa secao -> {titulo, conteudo}, replicando o info_paroquia do Express. */
export async function getParoquiaInfoMap(): Promise<Record<string, ParoquiaInfo>> {
  const rows = await prisma.paroquia_info.findMany()
  const map: Record<string, ParoquiaInfo> = {}
  for (const r of rows) map[r.secao] = { titulo: r.titulo, conteudo: r.conteudo }
  return map
}

/** Helper estilo Express: info.get('chave') -> titulo (texto curto) com fallback. */
export function infoTitulo(
  map: Record<string, ParoquiaInfo>,
  secao: string,
  fallback = '',
): string {
  return map[secao]?.titulo ?? fallback
}

export function infoConteudo(
  map: Record<string, ParoquiaInfo>,
  secao: string,
  fallback = '',
): string {
  return map[secao]?.conteudo ?? fallback
}

export async function getSiteFooterText(): Promise<string | undefined> {
  const row = await prisma.paroquia_info.findUnique({ where: { secao: 'rodape_texto' } })
  return row?.titulo
}

export async function getHomeData() {
  const [noticias, horarios, galeria, videos, info] = await Promise.all([
    prisma.noticias.findMany({ orderBy: { data_criacao: 'desc' }, take: 5 }),
    prisma.horarios_missas.findMany({ where: { ativo: true }, orderBy: { id: 'asc' } }),
    prisma.galeria.findMany({ where: { ativo: true }, orderBy: { data_upload: 'desc' }, take: 12 }),
    prisma.videos.findMany({
      where: { ativo: true },
      orderBy: [{ ordem: 'asc' }, { data_criacao: 'desc' }],
      take: 6,
    }),
    getParoquiaInfoMap(),
  ])

  return { noticias, horarios, galeria, videos, info }
}
