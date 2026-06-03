'use client'

import { useEffect, useState } from 'react'
import { truncate, youtubeId } from '@/lib/youtube'

type Video = { id: number; titulo: string; url_youtube: string; descricao: string | null }

export default function VideoGallery({ videos }: { videos: Video[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    if (!selectedId) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedId])

  return (
    <>
      <div className="videos-page-grid">
        {videos.map((video) => {
          const id = youtubeId(video.url_youtube)
          return (
            <article className="video-page-card" key={video.id}>
              {id ? (
                <button type="button" className="video-thumb" onClick={() => setSelectedId(id)} aria-label={`Assistir ${video.titulo}`}>
                  <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
                  <span className="play-btn"><i className="fas fa-play-circle" /></span>
                </button>
              ) : (
                <div className="video-thumb video-thumb-invalid"><i className="fas fa-video" /></div>
              )}
              <div className="video-body">
                <h2 className="video-titulo">{video.titulo}</h2>
                {video.descricao && <p className="video-desc">{truncate(video.descricao)}</p>}
                <a href={video.url_youtube} target="_blank" rel="noopener noreferrer" className="video-link">
                  <i className="fab fa-youtube" /> Assistir no YouTube
                </a>
              </div>
            </article>
          )
        })}
      </div>
      {selectedId && (
        <div className="video-modal open" role="dialog" aria-modal="true" aria-label="Player de vídeo" onClick={() => setSelectedId(null)}>
          <div className="modal-inner" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" aria-label="Fechar vídeo" onClick={() => setSelectedId(null)}>&times;</button>
            <iframe src={`https://www.youtube.com/embed/${selectedId}?autoplay=1`} title="Vídeo da Paróquia São Sebastião" allowFullScreen allow="autoplay; encrypted-media" />
          </div>
        </div>
      )}
    </>
  )
}
