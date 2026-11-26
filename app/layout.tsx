import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { appName, siteUrl } from '@/lib/shared';
import { ptBR } from '@/lib/translations';
import './global.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName} — O jeito fácil de gerenciar sua assistência técnica`,
    template: `%s | ${appName}`,
  },
  description:
    'Documentação do Fixr: regras de negócio, banco de dados, autenticação, ordens de serviço e toda a evolução do projeto semestre a semestre.',
  openGraph: { siteName: appName, locale: 'pt_BR', type: 'website' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} font-sans antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <RootProvider i18n={{ locale: 'pt-BR', translations: ptBR }}>{children}</RootProvider>
      </body>
    </html>
  );
}
