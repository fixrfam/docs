import { Card as BaseCard, type CardProps } from 'fumadocs-ui/components/card';
import { ArrowUpRight } from 'lucide-react';
import Link from 'fumadocs-core/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { resolveIcon } from './icon';

/** Fumadocs card that also accepts a Lucide icon name as `icon`. */
export function Card({ icon, ...props }: Omit<CardProps, 'icon'> & { icon?: ReactNode | string }) {
  return <BaseCard icon={resolveIcon(icon)} {...props} />;
}

/** Large card with a preview image, used for external resources (articles, Figma). */
export function ImageCard({
  title,
  img,
  href,
  children,
}: {
  title: string;
  img: string;
  href: string;
  children?: ReactNode;
}) {
  const external = /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      external={external}
      className="not-prose group my-6 block overflow-hidden rounded-lg border bg-fd-card text-fd-card-foreground transition-colors hover:bg-fd-secondary/50"
    >
      <div className="border-b bg-fd-secondary/40">
        <Image src={img} alt={title} width={1600} height={900} className="h-auto w-full" />
      </div>
      <div className="flex items-start justify-between gap-4 px-4 py-3.5">
        <div>
          <p className="text-sm font-medium">{title}</p>
          {children && <div className="mt-0.5 text-sm text-fd-muted-foreground">{children}</div>}
        </div>
        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-fd-muted-foreground transition-colors group-hover:text-fd-foreground" />
      </div>
    </Link>
  );
}
