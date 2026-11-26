import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { ArrowUpRight } from 'lucide-react';
import { baseOptions } from '@/lib/layout.shared';
import { links } from '@/lib/shared';
import { source } from '@/lib/source';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...baseOptions()}
      tabs={{
        transform: (option) => ({
          ...option,
          icon: (
            <span className="flex size-full items-center justify-center rounded-lg bg-gradient-to-b from-fixr-400 to-fixr-600 text-white shadow-sm shadow-fixr-600/30 [&_svg]:size-4">
              {option.icon}
            </span>
          ),
        }),
      }}
      sidebar={{
        footer: (
          <a
            href={links.linktree}
            target="_blank"
            rel="noreferrer noopener"
            className="group mt-1 flex items-center justify-between rounded-xl border bg-gradient-to-br from-fixr-500/10 to-transparent p-3 text-sm transition-colors hover:border-fd-primary/40"
          >
            <span>
              <span className="block font-medium">Conheça a equipe</span>
              <span className="block text-xs text-fd-muted-foreground">Links úteis e contatos</span>
            </span>
            <ArrowUpRight className="size-4 text-fd-muted-foreground transition-colors group-hover:text-fd-primary" />
          </a>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
