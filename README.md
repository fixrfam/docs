# Fixr - Documentação

![Banner](./public/images/hero.svg)

Este repositório contém o código utilizado para gerar o site de documentação do **Fixr**, disponível em [docs.fixr.ricardo.gg](https://docs.fixr.ricardo.gg).

O site é construído com [Fumadocs](https://fumadocs.dev) sobre Next.js.

## Desenvolvimento

```bash
bun install
bun dev       # http://localhost:3000
bun run build # build de produção
```

## Estrutura

| Caminho                 | Conteúdo                                                        |
| ----------------------- | --------------------------------------------------------------- |
| `content/docs`          | Páginas em MDX. Cada semestre é uma pasta com seu `meta.json`.  |
| `content/docs/*/meta.json` | Título, ícone e ordem das páginas/grupos (`---Grupo---`) no menu. |
| `app/(home)`            | Landing page.                                                   |
| `app/docs`              | Layout e página da documentação.                                |
| `components`            | Componentes MDX (`Figure`, `ImageCard`, `Card`, `Accordion`…).  |
| `app/global.css`        | Tema e cores da marca Fixr.                                     |
| `public`                | Logos e imagens.                                                |

## Componentes disponíveis no MDX

- `<Callout type="info | warn | error | success | idea">` — avisos
- `<Cards>` / `<Card title icon="NomeDoIconeLucide" href>` — grade de cards
- `<ImageCard title img href>` — card com imagem de capa (artigos, Figma)
- `<Figure src caption>` — imagem com moldura, legenda e zoom
- `<Accordions>` / `<Accordion title icon>` — conteúdo expansível
- `<Steps>` / `<Step>` — passo a passo
- `<Tabs items={[...]}>` / `<Tab value>` — abas
- `<Files>` / `<Folder>` / `<File>` — árvore de arquivos
- `<TypeTable>` — tabela de tipos

Ícones usam os nomes do [Lucide](https://lucide.dev/icons) em PascalCase (ex.: `Wrench`, `Database`).
