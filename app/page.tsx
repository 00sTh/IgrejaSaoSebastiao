import { prisma } from '@/lib/db'

export default async function SmokeTest() {
  const [comunidades, santos, missas, paroquiaInfo] = await Promise.all([
    prisma.comunidades.count(),
    prisma.santos.count(),
    prisma.horarios_missas.count(),
    prisma.paroquia_info.count(),
  ])
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 40 }}>
      <h1>Next + Prisma + Neon OK</h1>
      <ul>
        <li>Comunidades: {comunidades}</li>
        <li>Santos: {santos}</li>
        <li>Horários de missa: {missas}</li>
        <li>Seções paróquia_info: {paroquiaInfo}</li>
      </ul>
    </main>
  )
}
