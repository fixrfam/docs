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
      className="not-prose group my-6 block overflow-hidden rounded-2xl border bg-fd-card text-fd-card-foreground shadow-sm transition-all hover:border-fd-primary/50 hover:shadow-lg hover:shadow-fd-primary/10"
    >
      <div className="relative overflow-hidden border-b bg-fd-muted">
        <Image
          src={img}
          alt={title}
          width={1600}
          height={900}
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex items-start gap-4 p-5">
        <div className="flex-1">
          <p className="font-heading text-base font-semibold">{title}</p>
          {children && <div className="mt-1 text-sm text-fd-muted-foreground">{children}</div>}
        </div>
        <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border bg-fd-background text-fd-muted-foreground transition-colors group-hover:border-fd-primary group-hover:bg-fd-primary group-hover:text-fd-primary-foreground">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
