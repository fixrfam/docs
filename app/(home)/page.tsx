import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, PenTool, Sparkles } from 'lucide-react';
import { GithubIcon, Icon } from '@/components/icon';
import { links } from '@/lib/shared';
import { semesters } from '@/lib/semesters';

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      {/* background */}
      <div aria-hidden className="fixr-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-12rem] -z-10 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-fixr-500/20 blur-3xl dark:bg-fixr-500/25"
      />

      {/* hero */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-16 sm:px-6 md:pt-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Link
              href="/docs/pecas_modelos_e_atribuicao/introducao"
              className="inline-flex items-center gap-2 rounded-full border border-fixr-500/40 bg-fixr-500/10 px-3.5 py-1.5 text-sm text-fd-primary transition-colors hover:bg-fixr-500/15"
            >
              <Sparkles className="size-4" />
              Novo: 6º semestre — peças, modelos e atribuição
              <ArrowRight className="size-3.5" />
            </Link>
            <h1 className="mt-6 font-heading text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Tudo sobre como o <span className="font-extrabold">Fixr</span> é{' '}
              <span className="font-extrabold">construído</span>
            </h1>
          </div>
          <div className="lg:pb-2">
            <p className="text-lg text-fd-muted-foreground">
              Regras de negócio, banco de dados, autenticação, ordens de serviço e toda a evolução do
              projeto, organizadas semestre a semestre.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg bg-fixr-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-fixr-500/25 transition-colors hover:bg-fixr-600"
              >
                <BookOpen className="size-4" />
                Ler a documentação
              </Link>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-background/80 px-5 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:bg-fd-accent"
              >
                <GithubIcon className="size-4" />
                GitHub
                <ArrowUpRight className="size-3.5 text-fd-muted-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* app preview */}
        <div className="relative mt-14 rounded-[1.75rem] border bg-fd-card/60 p-2 shadow-2xl shadow-fixr-500/10 backdrop-blur">
          <div className="overflow-hidden rounded-[1.25rem] border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/tela_divulgacao.png" alt="Fixr — tela de divulgação" className="w-full dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tela_divulgacao_dark.png"
              alt="Fixr — tela de divulgação"
              className="hidden w-full dark:block"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 rounded-b-[1.75rem] bg-gradient-to-t from-fd-background to-transparent"
          />
        </div>
      </section>

      {/* semesters */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-fd-primary">Semestres</span>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            A evolução do projeto, fase a fase
          </h2>
          <p className="max-w-2xl text-fd-muted-foreground">
            Cada semestre tem sua própria seção, com introdução, artigo e os detalhes de cada entrega.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {semesters.map((s) => (
            <Link
              key={s.number}
              href={s.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border bg-fd-card p-6 transition-all hover:-translate-y-0.5 hover:border-fixr-500/50 hover:shadow-xl hover:shadow-fixr-500/10"
            >
              <span
                aria-hidden
                className="absolute -right-3 -top-6 font-heading text-[7rem] font-extrabold leading-none text-fd-foreground/[0.04] transition-colors group-hover:text-fixr-500/10"
              >
                {s.number}
              </span>
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-b from-fixr-400 to-fixr-600 text-white shadow-md shadow-fixr-600/30">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-fd-muted-foreground">
                  {s.number}º semestre
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 flex-1 text-sm text-fd-muted-foreground">{s.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {s.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border bg-fd-background px-2 py-0.5 text-xs text-fd-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <ArrowUpRight className="absolute right-5 top-6 size-4 text-fd-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:text-fd-primary" />
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-fixr-500 to-fixr-700 p-8 text-white md:p-12">
          <div aria-hidden className="fixr-grid absolute inset-0 opacity-40 invert" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold md:text-3xl">Acompanhe o design no Figma</h2>
              <p className="mt-2 max-w-xl text-white/80">
                Telas da aplicação, sistema de design, wireframes e protótipos — tudo em um só lugar.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={links.figma}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-fixr-700 transition-colors hover:bg-fixr-50"
              >
                <PenTool className="size-4" />
                Abrir protótipo
              </a>
              <a
                href={links.linktree}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-white/10"
              >
                Conheça a equipe
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-fd-muted-foreground sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} Fixr — projeto acadêmico.</span>
          <div className="flex gap-5">
            <a href={links.github} className="hover:text-fd-foreground">GitHub</a>
            <a href={links.linktree} className="hover:text-fd-foreground">Linktree</a>
            <a href={links.email} className="hover:text-fd-foreground">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
