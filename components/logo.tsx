import { cn } from '@/lib/cn';

/** Fixr wordmark — swaps the light/dark artwork with the theme. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/logo_light.svg" alt="Fixr" width={101} height={20} className="h-[22px] w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/logo_dark.svg" alt="Fixr" width={101} height={20} className="hidden h-[22px] w-auto dark:block" />
    </span>
  );
}
