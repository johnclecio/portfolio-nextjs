# John Lima — Portfólio (Next.js + TypeScript)

https://portfolio-nextjs-seven-inky.vercel.app/



Site pessoal/portfólio desenvolvido com Next.js 15 (App Router) e TypeScript, com identidade visual futurista, piso holográfico em 3D, tema claro/escuro e arquitetura de CSS organizada em CSS Modules.

Site pessoal/portfólio construído com **Next.js 15 (App Router)** e **TypeScript**, com uma identidade visual futurista (piso holográfico em 3D, tema claro/escuro, animações sutis) e arquitetura de CSS organizada em **CSS Modules** compartilhados entre seções.

---

## ✨ Visão geral

O site é uma landing page de página única (`/`), dividida em 5 seções navegáveis por âncora:

| # | Seção | Conteúdo |
|---|---|---|
| 01 | **Hero** (`#inicio`) | Nome, cargo, stack, botões de CTA (GitHub/LinkedIn), Terra 3D com órbitas |
| 02 | **Sobre** (`#sobre`) | Texto de apresentação + card com destaques |
| 03 | **Tecnologias** (`#tecnologias`) | Grade de tecnologias com ícones |
| 04 | **Projetos** (`#projetos`) | Cards de projetos com link para os repositórios |
| 05 | **Contato** (`#contato`) | Cards de GitHub, LinkedIn e e-mail |

O `Header` e o `Footer` são compartilhados em todas as páginas via `layout.tsx`.

## 🎨 Destaques visuais

- **Piso 3D em perspectiva** (efeito "grid holográfico") no fundo do Hero, feito em CSS puro (`perspective` + `rotateX`), sem bibliotecas externas
- **Tema claro/escuro** alternável, usando CSS Custom Properties (`data-theme` na tag `<html>`)
- **Menu responsivo** com animação de hambúrguer → X
- **Scroll-spy**: o link ativo no menu é atualizado automaticamente conforme o usuário rola a página
- Componentes com **transições e microinterações** (hover em cards, brilho em botões, órbitas girando)

## 🧱 Stack

- [Next.js 15](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [React](https://react.dev/) (Client Components para interatividade: menu, tema)
- **CSS Modules** (sem framework de CSS externo)
- [ESLint](https://eslint.org/) (`eslint-config-next`) + [Prettier](https://prettier.io/)

## 📁 Estrutura do projeto

```
my-perfil/
├── public/
│   └── images/
│       └── earth.png              # Imagem da Terra usada no Hero
│
└── src/
    ├── app/
    │   ├── layout.tsx             # Root layout — Header, Footer e providers globais
    │   ├── page.tsx                # Página única — importa e renderiza as 5 seções
    │   ├── globals.css             # Design tokens, reset, piso 3D, grid do layout
    │   └── component/
    │       ├── Header/
    │       │   ├── index.tsx       # Client Component — menu, tema, navegação
    │       │   └── header.module.css
    │       ├── Footer/
    │       │   ├── index.tsx       # Client Component — botão "voltar ao topo"
    │       │   └── footer.module.css
    │       ├── Hero/
    │       │   ├── index.tsx       # Nome, cargo, CTA, Terra 3D
    │       │   └── hero.module.css
    │       ├── Sobre/
    │       │   ├── index.tsx       # Texto de apresentação + card de destaques
    │       │   └── sobre.module.css
    │       ├── Tecnologias/
    │       │   ├── index.tsx       # Grade de tecnologias com ícones
    │       │   └── tecnologias.module.css
    │       ├── Projetos/
    │       │   ├── index.tsx       # Cards de projetos
    │       │   └── projetos.module.css
    │       └── Contato/
    │           ├── index.tsx       # Cards de GitHub/LinkedIn/e-mail
    │           └── contato.module.css
    └── styles/
        └── shared.module.css       # Peças reutilizáveis entre seções (botões, tags, badge, etc.)
```

### Arquitetura de CSS — por que 3 camadas?

| Camada | Onde vive | O que contém |
|---|---|---|
| **Global** | `app/globals.css` | Variáveis de tema (`:root`), reset, fundo animado, grid do `<html>`, e classes usadas como string literal (`className="logo"`, `className="page"`, `className="layout"`) |
| **Compartilhado** | `styles/shared.module.css` | Componentes visuais reaproveitados em mais de uma seção: `.btn`, `.tag`, `.status-badge`, `.section` (esqueleto padrão), trilho numerado (`.section-index`) |
| **Por seção** | `app/page.module.css`, `header.module.css`, `footer.module.css` | Estilos exclusivos daquele componente específico |

Essa separação evita duplicar CSS entre seções parecidas e mantém uma única fonte de verdade para cores, espaçamentos e raios de borda — tudo referenciado via `var(--nome-do-token)`.

## 🚀 Instalação

Pré-requisitos: [Node.js](https://nodejs.org/) 18.18 ou superior.

```bash
# Clone o repositório
git clone https://github.com/johnclecio/portfolio-nextjs.git

# Entre na pasta do projeto
cd SEU-REPOSITORIO

# Instale as dependências
npm install
```

## ▶️ Executando localmente

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento (Turbopack) |
| `npm run build` | Gera a build de produção |
| `npm run start` | Roda a build de produção localmente |
| `npm run lint` | Roda o ESLint |
| `npm run format` | Formata o código com Prettier |

## 🖼️ Imagens

O site usa `next/image` para otimização automática (lazy loading, formatos modernos, `priority` na imagem do Hero para melhorar o LCP). Se você adicionar imagens de domínios externos (ex: capturas de projetos hospedadas fora do `public/`), lembre de liberar o domínio em `next.config.ts`:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'exemplo.com', pathname: '/**' },
    ],
  },
};

export default nextConfig;
```

## 🌗 Como funciona o tema claro/escuro

O botão de tema (no `Header`) alterna o atributo `data-theme` na tag `<html>`:
```javascript
document.documentElement.setAttribute('data-theme', 'light' | 'dark');
```
O `globals.css` define dois conjuntos de variáveis de cor — um padrão (`:root`) e um sobrescrito (`html[data-theme="light"]`) — então toda a paleta do site muda de uma vez, sem lógica condicional espalhada pelos componentes.

## 📱 Responsividade

O layout se adapta em 3 breakpoints principais:
- **Desktop** (padrão): grid de 3 colunas no Hero, menu horizontal
- **≤ 980px**: grids de seção reduzem de colunas, Hero empilha em coluna única
- **≤ 768px**: menu vira dropdown mobile (hambúrguer), trilho numerado lateral é ocultado para não competir por espaço

## 🔗 Contato

- GitHub: [github.com/johnclecio](https://github.com/johnclecio)
- LinkedIn: [linkedin.com/in/john-fideles](https://www.linkedin.com/in/john-fideles/)
- E-mail: johncleciofl@gmail.com

## 📝 Licença

Projeto pessoal — sinta-se à vontade para se inspirar, mas evite copiar diretamente para seu próprio portfólio.