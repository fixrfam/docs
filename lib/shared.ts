import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Fixr Docs';
export const siteUrl = 'https://docs.fixr.ricardo.gg';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const links = {
  github: 'https://github.com/fixrfam',
  linktree: 'https://linktr.ee/fixrfam',
  email: 'mailto:fixrfam@gmail.com',
  figma:
    'https://www.figma.com/design/IECYvToOBshaShNi7LtNwc/Fixr?node-id=16-185&t=6K7hhycmSNyXjswf-1',
};

export const gitConfig = {
  user: 'fixrfam',
  repo: 'docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
