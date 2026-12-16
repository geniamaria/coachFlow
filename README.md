# CoachFlow

Plataforma web para personal trainers gerirem clientes, agenda, treinos, progresso e metas num único lugar.

> Projeto desenvolvido por **Maria Genia** como aplicação de portfólio (Front-end, Back-end, base de dados e autenticação).

## Funcionalidades

- **Autenticação**: acesso protegido por login (NextAuth, credenciais configuradas por variáveis de ambiente).
- **Dashboard**: resumo com métricas reais (clientes, sessões de hoje, planos, próximas aulas, desempenho).
- **Clientes**: criar, listar, editar, consultar e remover clientes.
- **Agenda**: agendar, editar, concluir/cancelar e remover sessões.
- **Planos de treino**: criar planos com exercícios (séries, repetições, carga, descanso) associados a clientes.
- **Progresso**: registar avaliações físicas (peso, gordura corporal, medidas) e visualizar evolução em gráfico.
- **Metas**: definir objetivos por cliente e acompanhar o progresso.
- **Páginas em preparação**: Pagamentos e Contactos (placeholder).

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Prisma 6 + PostgreSQL
- NextAuth v4 (Credentials)
- Lucide React (ícones)

## Estrutura (resumo)

```text
app/
  api/            # Route handlers (clientes, agenda, treinos, progresso, metas, auth)
  clients/        # Gestão de clientes
  schedule/       # Agenda
  training/       # Planos de treino
  progress/       # Progresso/avaliações
  goals/          # Metas
  dashboard/      # Dashboard
  login/          # Login
  payments/       # Em preparação
  contacts/       # Em preparação
components/       # Componentes de UI
lib/              # Prisma client e utilitários
prisma/           # schema.prisma + migrations
auth.ts           # Configuração NextAuth
proxy.ts          # Proteção de rotas (Next.js 16)
```

## Requisitos

- Node.js **>= 20.9.0**
- PostgreSQL

## Configuração local

1. Instalar dependências:

```bash
npm install
```

2. Criar o ficheiro de ambiente a partir do exemplo e preencher os valores:

```bash
cp .env.example .env.local
```

Variáveis necessárias (ver `.env.example`): `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`.

3. Aplicar as migrações à base de dados:

```bash
npm run db:migrate
```

4. Iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — desenvolvimento
- `npm run build` — build de produção
- `npm start` — servir build de produção
- `npm run lint` — lint
- `npm run db:migrate` — aplicar migrações (dev)
- `npm run db:deploy` — aplicar migrações (produção)
- `npm run db:studio` — Prisma Studio

## Deploy

Ver o guia detalhado em [DEPLOY.md](./DEPLOY.md).

## Licença

Projeto desenvolvido para fins de aprendizagem e portfólio.
