# Igreja São Sebastião

Site público e painel administrativo da Paróquia São Sebastião em Ponte Nova/MG.

## Stack ativa

- Next.js 16 App Router, React 19 e TypeScript
- Prisma 7 com Neon PostgreSQL
- Clerk para login e autorização do painel
- Cloudinary para upload de imagens
- Nodemailer para notificações e respostas de contato

As implementações anteriores em Flask, Django e Express permanecem apenas como histórico. O código Express está em `legacy-express/`.

## Desenvolvimento

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

O site abre em `http://localhost:3000`. O painel abre em `http://localhost:3000/admin`.

## Variáveis de ambiente

Preencha as variáveis documentadas em `.env.example`. Para acessar o painel, a conta Clerk precisa ter:

```json
{ "role": "admin" }
```

em `publicMetadata`.

## Verificação

```bash
pnpm exec tsc --noEmit
pnpm build
```

## Rotas principais

| Área | Rotas |
| --- | --- |
| Site | `/`, `/noticias`, `/comunidades`, `/santos`, `/galeria`, `/horarios`, `/videos` |
| API pública | `POST /api/enviar-mensagem` |
| Admin | `/admin/dashboard`, `/admin/noticias`, `/admin/horarios`, `/admin/galeria`, `/admin/comunidades`, `/admin/santos`, `/admin/videos`, `/admin/mensagens` |

## Deploy

O deploy na Vercel usa a detecção nativa de Next.js. Cadastre as variáveis de `.env.example` no projeto Vercel e execute o build padrão.
