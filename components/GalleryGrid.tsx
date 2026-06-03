'use client'

import { useEffect, useState } from 'react'

type Photo = { id: number; titulo: string; imagem_url: string; categoria: string | null }

export default function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [selected, setSelected] = useState<Photo | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <>
      <div className="galeria-grid">
        {photos.map((photo) => (
          <button type="button" className="foto-card" key={photo.id} onClick={() => setSelected(photo)}>
            <img src={photo.imagem_url} alt={photo.titulo} loading="lazy" />
            <span className="foto-info">
              <span className="foto-titulo">{photo.titulo}</span>
              {photo.categoria && <span className="foto-cat">{photo.categoria}</span>}
            </span>
          </button>
        ))}
      </div>
      {selected && (
        <div className="lightbox open" role="dialog" aria-modal="true" aria-label={selected.titulo} onClick={() => setSelected(null)}>
          <button type="button" className="lightbox-close" aria-label="Fechar imagem" onClick={() => setSelected(null)}>
            &times;
          </button>
          <img src={selected.imagem_url} alt={selected.titulo} onClick={(event) => event.stopPropagation()} />
          <div className="lightbox-caption">{selected.titulo}</div>
        </div>
      )}
    </>
  )
}
