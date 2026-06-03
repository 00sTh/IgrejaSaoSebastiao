import { v2 as cloudinary } from 'cloudinary'

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp'])
const MAX_SIZE = Number(process.env.MAX_FILE_SIZE || 5 * 1024 * 1024)
const cloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME
  && process.env.CLOUDINARY_API_KEY
  && process.env.CLOUDINARY_API_SECRET,
)

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export class MediaValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'MediaValidationError'
  }
}

export async function uploadImage(file: File): Promise<string> {
  if (!cloudinaryConfigured) {
    throw new MediaValidationError('Cloudinary não configurado. Preencha as variáveis CLOUDINARY_* antes de enviar imagens.')
  }

  if (!ALLOWED_MIME.has(file.type)) {
    throw new MediaValidationError('Formato não suportado. Use PNG, JPG, GIF ou WEBP.')
  }

  if (file.size > MAX_SIZE) {
    throw new MediaValidationError(`Arquivo muito grande. Máximo ${MAX_SIZE / 1024 / 1024}MB.`)
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'igrejasaosebastiao', resource_type: 'image' },
      (error, result) => {
        if (error || !result) return reject(error ?? new Error('Upload falhou'))
        resolve(result.secure_url)
      },
    )

    stream.end(buffer)
  })
}
