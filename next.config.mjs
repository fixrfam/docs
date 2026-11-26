import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** Top-level sections of the old Mintlify site (served at the root). */
const legacySections = [
  'modelo',
  'bancodedados',
  'implementacoes',
  'OAuth_e_cliente',
  'ordem_de_servico_e_rbac',
  'pecas_modelos_e_atribuicao',
];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/introducao', destination: '/docs', permanent: true },
      { source: '/comousar', destination: '/docs/comousar', permanent: true },
      ...legacySections.map((section) => ({
        source: `/${section}/:path*`,
        destination: `/docs/${section}/:path*`,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.md',
        destination: '/llms.mdx/docs/:path*.md',
      },
      {
        source: '/docs/:path*.txt',
        destination: '/llms.mdx/docs/:path*.txt',
      },
    ];
  },
};

export default withMDX(config);
