import { existsSync, readFileSync } from 'node:fs'
import { neon } from '@neondatabase/serverless'

function loadEnv(path) {
  if (!existsSync(path)) return {}
  return Object.fromEntries(
    readFileSync(path, 'utf8')
      .split('\n')
      .filter((line) => line.includes('=') && !line.trimStart().startsWith('#'))
      .map((line) => {
        const separator = line.indexOf('=')
        return [line.slice(0, separator), line.slice(separator + 1)]
      }),
  )
}

function check(condition, message) {
  if (!condition) throw new Error(message)
}

const env = { ...loadEnv('.env'), ...loadEnv('.env.local'), ...process.env }
check(env.DATABASE_URL, 'DATABASE_URL não configurada')

const sql = neon(env.DATABASE_URL)
const token = `__codex_smoke_${Date.now()}__`
const tested = []

try {
  const [noticia] = await sql`
    INSERT INTO noticias (titulo, conteudo, tipo)
    VALUES (${token}, ${'conteúdo inicial'}, ${'Teste'})
    RETURNING id
  `
  await sql`UPDATE noticias SET conteudo = ${'conteúdo atualizado'} WHERE id = ${noticia.id}`
  const [noticiaCheck] = await sql`SELECT conteudo FROM noticias WHERE id = ${noticia.id}`
  check(noticiaCheck.conteudo === 'conteúdo atualizado', 'CRUD notícias falhou')
  tested.push('notícias')

  const [missa] = await sql`
    INSERT INTO horarios_missas (dia_semana, horario, tipo, nome, ativo)
    VALUES (${'Segunda-feira'}, ${'09:00'}, ${'Missa'}, ${token}, ${true})
    RETURNING id
  `
  await sql`UPDATE horarios_missas SET horario = ${'09:30'} WHERE id = ${missa.id}`
  const [missaCheck] = await sql`SELECT horario FROM horarios_missas WHERE id = ${missa.id}`
  check(missaCheck.horario === '09:30', 'CRUD missas falhou')
  tested.push('missas')

  const [confissao] = await sql`
    INSERT INTO horarios_confissao (dia_semana, horario, ativo)
    VALUES (${token}, ${'14:00'}, ${true})
    RETURNING id
  `
  await sql`UPDATE horarios_confissao SET ativo = ${false} WHERE id = ${confissao.id}`
  const [confissaoCheck] = await sql`SELECT ativo FROM horarios_confissao WHERE id = ${confissao.id}`
  check(confissaoCheck.ativo === false, 'CRUD confissões falhou')
  tested.push('confissões')

  const [foto] = await sql`
    INSERT INTO galeria (titulo, imagem_url, ativo)
    VALUES (${token}, ${'https://example.com/smoke.jpg'}, ${true})
    RETURNING id
  `
  await sql`UPDATE galeria SET descricao = ${'descrição atualizada'} WHERE id = ${foto.id}`
  const [fotoCheck] = await sql`SELECT descricao FROM galeria WHERE id = ${foto.id}`
  check(fotoCheck.descricao === 'descrição atualizada', 'CRUD galeria falhou')
  tested.push('galeria')

  const [comunidade] = await sql`
    INSERT INTO comunidades (nome, bairro, ativo)
    VALUES (${token}, ${'Bairro teste'}, ${true})
    RETURNING id
  `
  const [comunidadeHorario] = await sql`
    INSERT INTO comunidade_horarios (comunidade_id, tipo, dia_semana, horario)
    VALUES (${comunidade.id}, ${'missa'}, ${'Quarta-feira'}, ${'19:00'})
    RETURNING id
  `
  await sql`UPDATE comunidades SET bairro = ${'Bairro atualizado'} WHERE id = ${comunidade.id}`
  const [comunidadeCheck] = await sql`
    SELECT c.bairro, h.id AS horario_id
    FROM comunidades c
    JOIN comunidade_horarios h ON h.comunidade_id = c.id
    WHERE c.id = ${comunidade.id} AND h.id = ${comunidadeHorario.id}
  `
  check(comunidadeCheck.bairro === 'Bairro atualizado', 'CRUD comunidades falhou')
  tested.push('comunidades e horários locais')

  const [santo] = await sql`
    INSERT INTO santos (nome, categoria, ativo)
    VALUES (${token}, ${'outros'}, ${true})
    RETURNING id
  `
  await sql`UPDATE santos SET dia_festa = ${'01 de janeiro'} WHERE id = ${santo.id}`
  const [santoCheck] = await sql`SELECT dia_festa FROM santos WHERE id = ${santo.id}`
  check(santoCheck.dia_festa === '01 de janeiro', 'CRUD santos falhou')
  tested.push('santos')

  const [video] = await sql`
    INSERT INTO videos (titulo, url_youtube, ativo)
    VALUES (${token}, ${'https://www.youtube.com/embed/dQw4w9WgXcQ'}, ${true})
    RETURNING id
  `
  await sql`UPDATE videos SET ordem = ${99} WHERE id = ${video.id}`
  const [videoCheck] = await sql`SELECT ordem FROM videos WHERE id = ${video.id}`
  check(videoCheck.ordem === 99, 'CRUD vídeos falhou')
  tested.push('vídeos')

  const [mensagem] = await sql`
    INSERT INTO mensagens_contato (nome, email, mensagem, lida)
    VALUES (${token}, ${'smoke@example.com'}, ${'Mensagem temporária do smoke test'}, ${false})
    RETURNING id
  `
  await sql`
    UPDATE mensagens_contato
    SET resposta = ${'Resposta temporária'}, data_resposta = NOW(), lida = ${true}
    WHERE id = ${mensagem.id}
  `
  const [mensagemCheck] = await sql`SELECT lida, resposta FROM mensagens_contato WHERE id = ${mensagem.id}`
  check(mensagemCheck.lida === true && mensagemCheck.resposta === 'Resposta temporária', 'CRUD mensagens falhou')
  tested.push('mensagens')

  const [info] = await sql`
    INSERT INTO paroquia_info (secao, titulo, conteudo)
    VALUES (${token}, ${'Título inicial'}, ${'Conteúdo inicial'})
    RETURNING id
  `
  await sql`UPDATE paroquia_info SET titulo = ${'Título atualizado'} WHERE id = ${info.id}`
  const [infoCheck] = await sql`SELECT titulo FROM paroquia_info WHERE id = ${info.id}`
  check(infoCheck.titulo === 'Título atualizado', 'CRUD informações falhou')
  tested.push('informações')

  await sql`INSERT INTO configuracoes (chave, valor) VALUES (${token}, ${'inicial'})`
  await sql`UPDATE configuracoes SET valor = ${'atualizado'} WHERE chave = ${token}`
  const [configCheck] = await sql`SELECT valor FROM configuracoes WHERE chave = ${token}`
  check(configCheck.valor === 'atualizado', 'CRUD configurações falhou')
  tested.push('configurações')

  const [contato] = await sql`
    INSERT INTO contatos (tipo, valor)
    VALUES (${token}, ${'inicial'})
    RETURNING id
  `
  await sql`UPDATE contatos SET valor = ${'atualizado'} WHERE id = ${contato.id}`
  const [contatoCheck] = await sql`SELECT valor FROM contatos WHERE id = ${contato.id}`
  check(contatoCheck.valor === 'atualizado', 'CRUD contatos falhou')
  tested.push('contatos')

  console.log(JSON.stringify({ status: 'ok', tested }, null, 2))
} finally {
  await sql`DELETE FROM comunidade_horarios WHERE comunidade_id IN (SELECT id FROM comunidades WHERE nome = ${token})`
  await sql`DELETE FROM comunidades WHERE nome = ${token}`
  await sql`DELETE FROM noticias WHERE titulo = ${token}`
  await sql`DELETE FROM horarios_missas WHERE nome = ${token}`
  await sql`DELETE FROM horarios_confissao WHERE dia_semana = ${token}`
  await sql`DELETE FROM galeria WHERE titulo = ${token}`
  await sql`DELETE FROM santos WHERE nome = ${token}`
  await sql`DELETE FROM videos WHERE titulo = ${token}`
  await sql`DELETE FROM mensagens_contato WHERE nome = ${token}`
  await sql`DELETE FROM paroquia_info WHERE secao = ${token}`
  await sql`DELETE FROM configuracoes WHERE chave = ${token}`
  await sql`DELETE FROM contatos WHERE tipo = ${token}`
}
