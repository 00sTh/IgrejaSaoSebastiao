import { prisma } from '../lib/db'

const TAG = '__TEST_CRUD_' + Date.now() + '__'
const results: Array<{ name: string; status: 'OK' | 'FAIL'; detail?: unknown }> = []
const ids: Record<string, number> = {}

async function run(name: string, fn: () => Promise<unknown>) {
  try {
    const v = await fn()
    results.push({ name, status: 'OK', detail: v })
    console.log('OK  ', name, v ? '— ' + JSON.stringify(v).slice(0, 120) : '')
  } catch (e: unknown) {
    const m = (e instanceof Error ? e.message : String(e)).replace(/\s+/g, ' ').slice(0, 220)
    results.push({ name, status: 'FAIL', detail: m })
    console.log('FAIL', name, '—', m)
  }
}

async function main() {
  // noticias
  await run('noticias.create', async () => {
    const r = await prisma.noticias.create({ data: { titulo: TAG + ' notícia', conteudo: 'teste', tipo: 'Notícia' } })
    ids.noticia = r.id; return { id: r.id }
  })
  await run('noticias.update', async () => {
    const r = await prisma.noticias.update({ where: { id: ids.noticia }, data: { subtitulo: 'editada' } })
    return { subtitulo: r.subtitulo }
  })
  await run('noticias.read', async () => prisma.noticias.findUnique({ where: { id: ids.noticia } }).then(r => ({ titulo: r?.titulo })))

  // horarios_missas
  await run('horarios_missas.create', async () => {
    const r = await prisma.horarios_missas.create({ data: { dia_semana: 'Sexta-feira', horario: '19:00', tipo: 'Missa', nome: TAG } })
    ids.horario = r.id; return { id: r.id }
  })
  await run('horarios_missas.update', async () => {
    const r = await prisma.horarios_missas.update({ where: { id: ids.horario }, data: { horario: '20:00' } })
    return { horario: r.horario }
  })

  // horarios_confissao
  await run('horarios_confissao.create', async () => {
    const r = await prisma.horarios_confissao.create({ data: { dia_semana: 'Sábado', horario: '16:00' } })
    ids.confissao = r.id; return { id: r.id }
  })

  // galeria
  await run('galeria.create', async () => {
    const r = await prisma.galeria.create({ data: { titulo: TAG + ' foto', imagem_url: 'https://example.com/x.jpg', categoria: 'Eventos' } })
    ids.galeria = r.id; return { id: r.id }
  })

  // comunidades (bairro is required)
  await run('comunidades.create', async () => {
    const r = await prisma.comunidades.create({ data: { nome: TAG + ' Comunidade', bairro: 'Teste', descricao: 'd', endereco: 'rua x' } })
    ids.comunidade = r.id; return { id: r.id }
  })
  await run('comunidade_horarios.create', async () => {
    const r = await prisma.comunidade_horarios.create({ data: { comunidade_id: ids.comunidade, tipo: 'missa', dia_semana: 'Domingo', horario: '08:00' } })
    ids.comHorario = r.id; return { id: r.id }
  })

  // santos
  await run('santos.create', async () => {
    const r = await prisma.santos.create({ data: { nome: TAG + ' Santo', descricao: 'd', categoria: 'padroeiros', ativo: true } })
    ids.santo = r.id; return { id: r.id }
  })

  // videos
  await run('videos.create', async () => {
    const r = await prisma.videos.create({ data: { titulo: TAG + ' vídeo', url_youtube: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' } })
    ids.video = r.id; return { id: r.id }
  })

  // paroquia_info upsert (secao unique)
  await run('paroquia_info.upsert', async () => {
    const r = await prisma.paroquia_info.upsert({
      where: { secao: TAG + '_secao' },
      create: { secao: TAG + '_secao', titulo: 't', conteudo: 'c' },
      update: { titulo: 't2' },
    })
    ids.info = r.id; return { id: r.id }
  })

  // counts (read-only)
  await run('mensagens_contato.count', async () => ({ count: await prisma.mensagens_contato.count() }))
  await run('configuracoes.count', async () => ({ count: await prisma.configuracoes.count() }))
  await run('users.count', async () => ({ count: await prisma.users.count() }))
  await run('banco_imagens.count', async () => ({ count: await prisma.banco_imagens.count() }))

  console.log('\n=== CLEANUP ===')
  const rm = async (model: string, id?: number) => {
    if (!id) return
    try { await (prisma as any)[model].delete({ where: { id } }); console.log('rm', model, id) }
    catch (e: any) { console.log('skip', model, e.message?.slice(0, 80)) }
  }
  await rm('comunidade_horarios', ids.comHorario)
  await rm('comunidades', ids.comunidade)
  await rm('noticias', ids.noticia)
  await rm('horarios_missas', ids.horario)
  await rm('horarios_confissao', ids.confissao)
  await rm('galeria', ids.galeria)
  await rm('santos', ids.santo)
  await rm('videos', ids.video)
  await rm('paroquia_info', ids.info)

  // Sweep any leftover test rows from previous runs by tag
  console.log('\n=== SWEEP previous test rows by tag ===')
  for (const m of ['noticias','horarios_missas','galeria','comunidade_horarios','comunidades','santos','videos','paroquia_info']) {
    try {
      const d = await (prisma as any)[m].deleteMany({ where: { OR: [
        { titulo: { contains: '__TEST_CRUD_' } },
        { nome: { contains: '__TEST_CRUD_' } },
        { secao: { contains: '__TEST_CRUD_' } },
      ].filter(c => true) } })
      if (d?.count) console.log('swept', m, d.count)
    } catch (e: any) {
      // ignore models without those fields
    }
  }

  console.log('\n=== SUMMARY ===')
  const ok = results.filter(r => r.status === 'OK').length
  const fail = results.filter(r => r.status === 'FAIL').length
  console.log(`${ok} OK / ${fail} FAIL`)
  for (const r of results.filter(r => r.status === 'FAIL')) console.log('  - FAIL:', r.name, '—', r.detail)

  await prisma.$disconnect()
}

main().catch(e => { console.error(e); process.exit(1) })
