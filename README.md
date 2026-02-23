# Tallodden Bike Park

Monorepo for Tallodden Bike Park – Next.js frontend + Sanity Studio CMS.

## Struktur

```
tallodden-bike-park/
├── apps/
│   ├── web/          # Next.js App Router (frontend)
│   └── studio/       # Sanity Studio v3 (CMS)
├── pnpm-workspace.yaml
└── package.json
```

## Kom i gang

### 1. Klon og installer

```bash
git clone <repo>
cd tallodden-bike-park
pnpm install
```

### 2. Konfigurer miljøvariabler

```bash
# Web
cp apps/web/.env.example apps/web/.env.local

# Studio
cp apps/studio/.env.example apps/studio/.env.local
```

Fyll inn dine Sanity-verdier:
- `NEXT_PUBLIC_SANITY_PROJECT_ID` – finn i sanity.io/manage
- `SANITY_API_READ_TOKEN` – opprett i Sanity → API → Tokens

### 3. Start utvikling

```bash
pnpm dev
```

- Frontend: http://localhost:3000
- Studio: http://localhost:3333

## Deploy

### Vercel (frontend)
1. Koble til GitHub-repo i Vercel
2. Root directory: `apps/web`
3. Legg inn alle miljøvariabler
4. Deploy

### Sanity Studio (hosted)
```bash
cd apps/studio
pnpm deploy
```

## Innholdstruktur (Sanity)

| Type | Beskrivelse |
|------|-------------|
| `homePage` | Singleton – forside med hero og løypestatus |
| `page` | Generiske sider med slug |
| `blogPost` | Nyhetsinnlegg med rik tekst |
| `gallery` | Bildesamlinger |

### Løypestatus
Administreres direkte på forsiden i Studio. Fargekoder:
- 🟢 Grønn – nybegynner
- 🔵 Blå – middels
- 🔴 Rød – vanskelig
- ⚫ Svart – ekspert

## Teknologi

- **Next.js 15** – App Router, React Server Components
- **Sanity v3** – Hosted Studio, GROQ
- **TailwindCSS 3** – Utility-first styling
- **TypeScript strict** – `noUncheckedIndexedAccess` aktivert
- **pnpm workspaces** – Monorepo
