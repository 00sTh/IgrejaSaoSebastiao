import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import { formatDate, sanitizeRichText, splitPipe, youtubeEmbedUrl } from '@/lib/content'
import { getHomeData, infoConteudo, infoTitulo } from '@/lib/queries'

export const metadata: Metadata = {
  title: 'Paróquia São Sebastião - Onde a Fé Encontra a Comunidade',
  alternates: { canonical: '/' },
  openGraph: { url: '/', images: ['/img/logo.png'] },
}

export default async function Home() {
  const { noticias, horarios, galeria, videos, info } = await getHomeData()
  const missas = horarios.filter((item) => ['Missa', 'Missa Solene', 'Missa com Crianças'].includes(item.tipo || ''))
  const featuredVideo = videos[0]
  const featuredEmbed = featuredVideo ? youtubeEmbedUrl(featuredVideo.url_youtube) : null
  const secondaryVideos = videos.slice(1).map((video) => ({ ...video, embed: youtubeEmbedUrl(video.url_youtube) }))
  const address = infoTitulo(info, 'localizacao_endereco', 'Praça Getúlio Vargas, 92 - Centro, Ponte Nova - MG')
  const phones = infoTitulo(info, 'localizacao_telefones', '(31) 98888-6796')
  const email = infoTitulo(info, 'localizacao_email', 'contato@igrejasst.org')

  return (
    <main id="main-content">
      <section id="hero" className="hero-section">
        <div className="hero-overlay" />
        <div className="container">
          <h1>{infoTitulo(info, 'hero_titulo', 'Igreja São Sebastião')}</h1>
          <p className="hero-subtitle">{infoTitulo(info, 'hero_subtitulo', 'Onde a Fé Encontra a Comunidade em Ponte Nova')}</p>
          <a href="#missas-horarios" className="btn btn-secondary hero-cta">
            {infoTitulo(info, 'hero_botao', 'Ver Horários das Missas')}
          </a>
        </div>
      </section>

      <section id="videos" className="videos-section section-padding">
        <div className="container">
          <div className="videos-section-header">
            <span className="videos-badge"><i className="fab fa-youtube" /> Missas &amp; Celebrações</span>
            <h2>Participe de Onde Estiver</h2>
            <p>Assista às missas e celebrações da Paróquia São Sebastião ao vivo ou quando quiser.</p>
          </div>
          {featuredVideo && featuredEmbed ? (
            <>
              <div className="video-featured-wrap">
                <div className="video-embed-wrapper">
                  <iframe src={`${featuredEmbed}?rel=0`} title={featuredVideo.titulo} loading="lazy" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
                </div>
                <div className="video-featured-info">
                  <span className="video-featured-label"><i className="fas fa-play-circle" /> Mais recente</span>
                  <h3>{featuredVideo.titulo}</h3>
                  {featuredVideo.descricao && <p>{featuredVideo.descricao}</p>}
                </div>
              </div>
              {secondaryVideos.length > 0 && (
                <div className="videos-grid videos-grid-secondary">
                  {secondaryVideos.map((video) => video.embed && (
                    <article className="video-card video-card-dark" key={video.id}>
                      <div className="video-embed-wrapper">
                        <iframe src={`${video.embed}?rel=0`} title={video.titulo} loading="lazy" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
                      </div>
                      <div className="video-info">
                        <h3>{video.titulo}</h3>
                        {video.descricao && <p>{video.descricao}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="videos-empty"><i className="fab fa-youtube" /><p>Os vídeos das missas aparecerão aqui em breve.</p></div>
          )}
        </div>
      </section>

      <section id="a-paroquia" className="about-section section-padding">
        <div className="container">
          <div className="about-content">
            <h2>{infoTitulo(info, 'sobre_titulo', 'Seja Bem-Vindo à Nossa Comunidade!')}</h2>
            <p>{infoTitulo(info, 'sobre_texto', 'A Igreja São Sebastião tem sido um farol de fé e esperança para a comunidade.')}</p>
            <a href="#historia" className="btn btn-outline">Saiba Mais Sobre Nós</a>
          </div>
          <div className="about-image">
            <img src="/img/Comunidade_acolhedora.jpg" alt="Membros da comunidade da Paróquia São Sebastião reunidos" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="missas-horarios" className="hours-section section-padding bg-light">
        <div className="container">
          <h2>{infoTitulo(info, 'horarios_titulo', 'Horários Importantes')}</h2>
          <div className="hours-grid">
            <div className="hour-card">
              <i className="fas fa-church icon-lg" />
              <h3>{infoTitulo(info, 'missas_titulo', 'Missas')}</h3>
              <ul>
                {missas.length > 0 ? missas.map((horario) => (
                  <li key={horario.id}><i className="fas fa-calendar-alt" /> {horario.dia_semana}: {horario.horario}{horario.nome && ` - ${horario.nome}`}</li>
                )) : <li><i className="fas fa-info-circle" /> Horários em breve</li>}
              </ul>
            </div>
            <div className="hour-card">
              <i className="fas fa-cross icon-lg" />
              <h3>{infoTitulo(info, 'confissoes_titulo', 'Confissões')}</h3>
              <ul>
                {splitPipe(infoTitulo(info, 'confissoes_horarios', 'Terça a Sexta: 14h às 17h|Sábado: 9h às 12h')).map((item) => (
                  <li key={item}><i className="fas fa-calendar-alt" /> {item}</li>
                ))}
                <li><i className="fas fa-info-circle" /> Procure a secretaria para mais informações</li>
              </ul>
            </div>
            <div className="hour-card">
              <i className="fas fa-users icon-lg" />
              <h3>{infoTitulo(info, 'secretaria_titulo', 'Secretaria')}</h3>
              <ul>
                <li><i className="fas fa-calendar-alt" /> {infoTitulo(info, 'secretaria_horarios', 'Segunda a Sexta: 13h às 18h')}</li>
                <li><i className="fas fa-phone-alt" /> {infoTitulo(info, 'secretaria_telefone', '(31) 3295-1379')}</li>
                <li><i className="fas fa-envelope" /> {infoTitulo(info, 'secretaria_email', 'contato@igrejasst.org')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="eventos-avisos" className="events-section section-padding">
        <div className="container">
          <h2>Próximos Eventos e Avisos</h2>
          <div className="events-grid">
            {noticias.length > 0 ? noticias.map((noticia) => (
              <article className="event-card" key={noticia.id}>
                {noticia.imagem_url && <div className="card-image"><img src={noticia.imagem_url} alt={noticia.titulo} /></div>}
                <div className="card-content">
                  <h3>{noticia.titulo}</h3>
                  {noticia.subtitulo && <p className="event-subtitulo">{noticia.subtitulo}</p>}
                  <div className="event-content-text" dangerouslySetInnerHTML={{ __html: sanitizeRichText(noticia.conteudo) }} />
                  <span className="event-date">Publicado em: {formatDate(noticia.data_criacao)}</span>
                </div>
              </article>
            )) : (
              <article className="event-card"><div className="card-content"><h3>Nenhum evento no momento</h3><p>Em breve teremos novidades. Fique atento!</p></div></article>
            )}
          </div>
          {noticias.length > 0 && <div className="section-cta"><Link href="/noticias" className="btn btn-outline"><i className="fas fa-newspaper" /> Ver todas as notícias</Link></div>}
        </div>
      </section>

      <section id="galeria" className="gallery-section section-padding bg-light">
        <div className="container">
          <h2>{infoTitulo(info, 'galeria_titulo', 'Nossa Igreja em Imagens')}</h2>
          <div className="gallery-grid">
            {galeria.length > 0 ? galeria.map((foto) => (
              <img src={foto.imagem_url} alt={foto.titulo} className="gallery-item" title={foto.titulo} key={foto.id} loading="lazy" />
            )) : <p className="empty-grid">Nenhuma imagem na galeria ainda.</p>}
          </div>
          <div className="section-cta"><Link href="/galeria" className="btn btn-outline">Ver galeria completa</Link></div>
        </div>
      </section>

      <section id="historia" className="history-section section-padding">
        <div className="container">
          <h2>{infoTitulo(info, 'historia_titulo', 'Nossa História e Legado')}</h2>
          <div className="history-content">
            <div dangerouslySetInnerHTML={{ __html: sanitizeRichText(infoConteudo(info, 'historia_texto', '<p>História da igreja em breve.</p>')) }} />
            <div className="history-milestones">
              <h3>{infoTitulo(info, 'historia_marcos_titulo', 'Principais Marcos')}</h3>
              <ul>
                {splitPipe(infoConteudo(info, 'historia_marcos', '[Ano]: Fundação|[Ano]: Construção|[Ano]: Inauguração')).map((item) => <li key={item}><i className="fas fa-scroll" /> {item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="localizacao" className="location-section section-padding bg-light">
        <div className="container">
          <h2>{infoTitulo(info, 'localizacao_titulo', 'Onde Nos Encontrar')}</h2>
          <div className="location-details">
            <address>
              <p><i className="fas fa-map-marker-alt" /> {address}</p>
              <p><i className="fas fa-phone-alt" /> {phones}</p>
              <p><i className="fas fa-envelope" /> {email}</p>
            </address>
            <div className="map-container">
              <iframe src={infoTitulo(info, 'localizacao_mapa')} width="600" height="450" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Mapa da Paróquia São Sebastião" />
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="contact-section section-padding bg-dark">
        <div className="container">
          <h2>{infoTitulo(info, 'contato_titulo', 'Entre em Contato')}</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>{infoTitulo(info, 'contato_subtitulo', 'Estamos Prontos para Ajudar')}</h3>
              <p>{infoTitulo(info, 'contato_texto', 'Tem dúvidas, sugestões ou precisa de mais informações? Fale conosco!')}</p>
              <ul>
                <li><i className="fas fa-map-marker-alt" /> {address}</li>
                <li><i className="fas fa-phone-alt" /> {phones}</li>
                <li><i className="fas fa-envelope" /> <a href={`mailto:${email}`}>{email}</a></li>
                <li><i className="fas fa-clock" /> Secretaria: {infoTitulo(info, 'secretaria_horarios', 'Segunda a Sexta, 13h às 18h')}</li>
              </ul>
            </div>
            <div className="contact-form-container">
              <h3>Envie-nos uma Mensagem</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
