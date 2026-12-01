<div align="center">

# NPA Next Template

**Ponto de partida oficial dos sites e sistemas da NPA Tecnologia.**
Projeto novo nasce com o mesmo padrão de código, CI e governança.

[![CI](https://github.com/NPATecnologia/npa-next-template/actions/workflows/ci.yml/badge.svg)](https://github.com/NPATecnologia/npa-next-template/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-00D4FF?logo=nextdotjs&logoColor=white&labelColor=070912)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-00D4FF?logo=typescript&logoColor=white&labelColor=070912)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-00D4FF?logo=tailwindcss&logoColor=white&labelColor=070912)

</div>

---

## O que vem pronto

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | Next.js 16, App Router | Server Components por padrão, deploy direto na Vercel |
| Linguagem | TypeScript estrito | Erro de tipo quebra o CI, não a produção |
| Estilo | Tailwind CSS v4 | Tokens da marca em `src/app/globals.css` (fundo `#070912`, ciano `#00D4FF`) |
| Fontes | Outfit + JetBrains Mono | Identidade da NPA via `next/font`, sem requisição externa em produção |
| Qualidade | ESLint, Prettier, EditorConfig, commitlint | Mesmo estilo em todo repositório |
| CI | GitHub Actions | Tipos, lint e build a cada push e pull request |
| Governança | Dependabot, templates de issue e PR, `SECURITY.md`, `CONTRIBUTING.md`, `CODEOWNERS` | Projeto de cliente já nasce auditável |

## Como usar

1. Clique em **Use this template** no GitHub (ou `gh repo create <nome> --template NPATecnologia/npa-next-template`).
2. Instale e rode:

```bash
npm install
npm run dev        # http://localhost:3000
```

3. Troque `src/app/page.tsx` e os metadados em `src/app/layout.tsx`.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build localmente |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Estrutura

```
src/app/
├── layout.tsx    # fontes, idioma pt-BR, metadados
├── page.tsx      # página inicial (troque pela do projeto)
└── globals.css   # tokens da marca no Tailwind v4
.github/          # CI, Dependabot, templates de issue e PR
```

## Deploy

Push em `main` publica na Vercel; pull request gera prévia.

---

<div align="center">

Desenvolvido por **[NPA Tecnologia](https://www.npatecnologia.com.br/)** · Licença MIT

</div>
