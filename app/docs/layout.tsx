import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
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
            <span className="flex size-full items-center justify-center rounded-md border bg-fd-background text-fd-foreground [&_svg]:size-3.5">
              {option.icon}
            </span>
          ),
        }),
      }}
    >
      {children}
    </DocsLayout>
  );
}
