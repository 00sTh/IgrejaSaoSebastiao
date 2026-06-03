import sanitizeHtml from 'sanitize-html'
export { truncate, youtubeEmbedUrl, youtubeId } from './youtube'

export function formatDate(value: Date | null | undefined): string {
  if (!value) return ''
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo' }).format(value)
}

export function splitPipe(value: string): string[] {
  return value.split('|').map((item) => item.trim()).filter(Boolean)
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(value, {
    allowedTags: [
      'p', 'br', 'strong', 'em', 'b', 'i', 'u', 'a', 'ul', 'ol', 'li',
      'h2', 'h3', 'h4', 'blockquote', 'span',
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      span: ['class'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: 'a',
        attribs: {
          ...attribs,
          rel: attribs.target === '_blank' ? 'noopener noreferrer' : (attribs.rel ?? ''),
        },
      }),
    },
  })
}
