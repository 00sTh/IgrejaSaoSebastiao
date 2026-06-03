import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    // Neon: introspect/migrate usam a URL direct (sem -pooler); o runtime usa a pooled via adapter
    url: env('DIRECT_URL'),
  },
})
