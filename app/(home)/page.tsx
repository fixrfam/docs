import Link from 'next/link';
import { ArrowRight, ArrowUpRight, PenTool, Users } from 'lucide-react';
import { GithubIcon, Icon } from '@/components/icon';
import { links } from '@/lib/shared';
import { semesters } from '@/lib/semesters';

const resources = [
  {
    title: 'GitHub',
    description: 'Repositórios de código do Fixr.',
    href: links.github,
    icon: <GithubIcon className="size-4" />,
  },
  {
    title: 'Figma',
    description: 'Telas, sistema de design e protótipos.',
    href: links.figma,
    icon: <PenTool className="size-4" />,
  },
  {
    title: 'Equipe',
    description: 'Quem faz o Fixr e como falar com a gente.',
    href: links.linktree,
    icon: <Users className="size-4" />,
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col border-dashed xl:border-x">
        {/* hero */}
        <section className="flex flex-col items-center px-6 pb-14 pt-16 text-center md:pb-20 md:pt-24">
          <Link
            href="/docs/pecas_modelos_e_atribuicao/introducao"
            className="group inline-flex items-center gap-2 rounded-full border bg-fd-secondary/60 py-1 pl-1 pr-3 text-xs font-medium transition-colors hover:bg-fd-accent"
          >
            <span className="rounded-full bg-fixr-500 px-2 py-0.5 text-[11px] text-white">Novo</span>
            6º semestre: peças, modelos e atribuição
            <ArrowRight className="size-3 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
            A documentação do Fixr
          </h1>
          <p className="mt-5 max-w-2xl text-base text-balance text-fd-muted-foreground md:text-lg">
            Regras de negócio, banco de dados, autenticação e ordens de serviço. Como o sistema de
            gestão para assistências técnicas foi construído, semestre a semestre.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/docs"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-fixr-500 px-4 text-sm font-medium text-white transition-colors hover:bg-fixr-600"
            >
              Começar a ler
            </Link>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-9 items-center gap-2 rounded-md px-4 text-sm font-medium transition-colors hover:bg-fd-accent"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
          </div>
        </section>

        {/* product preview */}
        <section className="border-t border-dashed bg-fd-secondary/40 p-2 md:p-4">
          <div className="overflow-hidden rounded-lg border bg-fd-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/tela_divulgacao.png" alt="Tela inicial do Fixr" className="w-full dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tela_divulgacao_dark.png"
              alt="Tela inicial do Fixr"
              className="hidden w-full dark:block"
            />
          </div>
        </section>

        {/* semesters */}
        <section className="border-t border-dashed">
          <div className="flex items-end justify-between gap-4 px-6 pb-6 pt-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Semestres</h2>
              <p className="mt-1 text-sm text-fd-muted-foreground">
                Cada fase do projeto tem sua própria seção, com introdução, artigo e entregas.
              </p>
            </div>
            <Link
              href="/docs"
              className="hidden shrink-0 items-center gap-1 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground sm:inline-flex"
            >
              Ver tudo <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-px border-t bg-fd-border sm:grid-cols-2 lg:grid-cols-3">
            {semesters.map((s) => (
              <Link
                key={s.number}
                href={s.href}
                className="group relative flex flex-col bg-fd-background p-6 transition-colors hover:bg-fd-secondary/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-fd-muted-foreground">
                    {String(s.number).padStart(2, '0')}
                  </span>
                  <Icon
                    name={s.icon}
                    className="size-4 text-fd-muted-foreground transition-colors group-hover:text-fd-primary"
                  />
                </div>
                <h3 className="mt-8 font-medium">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
                  {s.description}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-wide text-fd-muted-foreground">
                  {s.topics.join(' · ')}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* resources */}
        <section className="border-t border-dashed">
          <div className="grid gap-px bg-fd-border md:grid-cols-3">
            {resources.map((r) => (
              <a
                key={r.title}
                href={r.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-start gap-3 bg-fd-background p-6 transition-colors hover:bg-fd-secondary/50"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md border">
                  {r.icon}
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-1 text-sm font-medium">
                    {r.title}
                    <ArrowUpRight className="size-3.5 text-fd-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                  <span className="mt-0.5 block text-sm text-fd-muted-foreground">{r.description}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="hatch h-10 flex-1 border-t border-dashed" />

        <footer className="border-t border-dashed px-6 py-6">
          <div className="flex flex-col items-center justify-between gap-2 text-sm text-fd-muted-foreground sm:flex-row">
            <span>Fixr · projeto acadêmico</span>
            <a href={links.email} className="transition-colors hover:text-fd-foreground">
              fixrfam@gmail.com
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
