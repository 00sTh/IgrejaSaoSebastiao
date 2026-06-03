# CLAUDE.md

Site e painel administrativo da Paróquia São Sebastião (Ponte Nova/MG). Código e conteúdo em pt-BR.

## Versão da arquitetura

`3.0.0` — migração ativa para Next.js 16. O Flask, o Django e o Express são legados. Não crie funcionalidades novas nessas bases.

## Stack ativa

- Next.js 16 App Router + React 19 + TypeScript
- Prisma 7 com adapter Neon em `lib/db.ts`
- Clerk Next.js para autenticação e autorização
- Cloudinary em `lib/media.ts`
- Nodemailer em `lib/mailer.ts`
- Zod e `sanitize-html` para validação de entradas

## Comandos

```bash
pnpm dev
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

Ambiente local: `http://localhost:3000`.

## Estrutura ativa

```text
app/
  (site)/                    # páginas públicas
  admin/                     # painel protegido + Server Actions
  api/enviar-mensagem/       # formulário público de contato
  sign-in/                   # login Clerk
components/
  admin/                     # componentes compartilhados do painel
lib/
  admin-auth.ts              # exige conta Clerk com role admin
  content.ts                 # sanitização e helpers públicos
  db.ts                      # singleton Prisma com Neon
  mailer.ts                  # notificações e respostas SMTP
  media.ts                   # upload Cloudinary
prisma/schema.prisma         # schema do banco existente
proxy.ts                     # clerkMiddleware para rotas /admin
legacy-express/              # implementação anterior, somente referência
```

## Autenticação

- `proxy.ts` exige sessão Clerk nas rotas `/admin(.*)`.
- `lib/admin-auth.ts` exige `publicMetadata.role === "admin"`.
- Cada Server Action chama `requireAdmin()` novamente antes de alterar dados.
- Configure `publicMetadata` da conta administrativa no Clerk:

```json
{ "role": "admin" }
```

## Dados

- Não altere nomes de tabelas ou colunas sem migração explícita: o banco Neon já existia antes do Next.js.
- Campos HTML publicados devem passar por `sanitizeRichText()`.
- Uploads aceitos: JPEG, PNG, GIF e WEBP, com limite definido por `MAX_FILE_SIZE`.
- As imagens novas são armazenadas no Cloudinary.

## Painel administrativo

As páginas em `app/admin/` cobrem dashboard, notícias, missas, confissões, galeria, comunidades e seus horários, santos, vídeos, mensagens, conteúdo da homepage, informações avançadas, configurações, contatos, upload avulso, permissões Clerk e ajuda.

## Deploy

A Vercel deve usar a detecção nativa do Next.js. Não recrie o `vercel.json` legado que apontava para `src/app.ts`.

Variáveis obrigatórias:

| Variável | Uso |
| --- | --- |
| `DATABASE_URL` | conexão pooled Neon no runtime |
| `DIRECT_URL` | conexão direta usada pelo Prisma CLI |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | frontend Clerk |
| `CLERK_SECRET_KEY` | backend Clerk |

Variáveis recomendadas:

| Variável | Uso |
| --- | --- |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | uploads |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | e-mails |
| `SITE_URL` | links absolutos e metadata |
| `MAX_FILE_SIZE` | limite de upload em bytes |

## Bugs corrigidos: não regredir

- A página pública de horários deve usar nomes completos como `Segunda-feira`; o banco existente não usa apenas `Segunda`.
- Rotas administrativas precisam validar role no servidor em cada mutação, além da proteção de navegação.
- Não reintroduzir o `vercel.json` do Express: ele direcionava o deploy para um arquivo removido.
