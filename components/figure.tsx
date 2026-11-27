import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import type { ComponentProps } from 'react';

/** Bordered, zoomable image with an optional caption (replaces Mintlify's `<Frame>`). */
export function Figure({
  src,
  alt,
  caption,
  ...props
}: Omit<ComponentProps<typeof ImageZoom>, 'src' | 'caption'> & {
  src: string;
  caption?: string;
}) {
  return (
    <figure className="not-prose my-6">
      <div className="overflow-hidden rounded-lg border bg-fd-secondary/40">
        <ImageZoom
          src={src}
          alt={alt ?? caption ?? ''}
          width={1600}
          height={900}
          sizes="(max-width: 900px) 100vw, 900px"
          className="m-0 h-auto w-full"
          {...props}
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center text-sm text-fd-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}
