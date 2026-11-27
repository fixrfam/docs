import { Accordion as BaseAccordion } from 'fumadocs-ui/components/accordion';
import type { ComponentProps, ReactNode } from 'react';
import { resolveIcon } from './icon';

/** Fumadocs accordion with optional Lucide icon next to the title. */
export function Accordion({
  icon,
  title,
  ...props
}: ComponentProps<typeof BaseAccordion> & { icon?: ReactNode | string }) {
  return (
    <BaseAccordion
      title={
        icon ? (
          <span className="inline-flex items-center gap-2.5">
            <span className="text-fd-muted-foreground [&_svg]:size-4">{resolveIcon(icon)}</span>
            {title}
          </span>
        ) : (
          title
        )
      }
      {...props}
    />
  );
}
