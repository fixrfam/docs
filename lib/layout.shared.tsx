import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Mail, Users } from 'lucide-react';
import { Logo } from '@/components/logo';
import { links } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
      url: '/',
    },
    githubUrl: links.github,
    links: [
      {
        type: 'icon',
        label: 'Equipe',
        text: 'Equipe',
        icon: <Users />,
        url: links.linktree,
        external: true,
      },
      {
        type: 'icon',
        label: 'Contato',
        text: 'Contato',
        icon: <Mail />,
        url: links.email,
        external: true,
      },
    ],
  };
}
