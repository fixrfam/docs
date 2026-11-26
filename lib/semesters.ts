export interface Semester {
  number: number;
  title: string;
  description: string;
  icon: string;
  href: string;
  topics: string[];
}

export const semesters: Semester[] = [
  {
    number: 1,
    title: 'Funcionalidades e Interface',
    description: 'Definição do problema, solução, regras de negócio e o sistema de design da interface.',
    icon: 'PenTool',
    href: '/docs/modelo/introducao',
    topics: ['Regras de negócio', 'Requisitos', 'Design system'],
  },
  {
    number: 2,
    title: 'Banco de Dados',
    description: 'Estrutura do banco de dados, modelo conceitual e físico, consultas e procedures.',
    icon: 'Database',
    href: '/docs/bancodedados/introducao',
    topics: ['DER', 'MySQL', 'Procedures'],
  },
  {
    number: 3,
    title: 'Implementações Iniciais',
    description: 'Sistema de autenticação, cadastro de empresas e funcionários e a base do sistema.',
    icon: 'Laptop',
    href: '/docs/implementacoes/introducao',
    topics: ['JWT', 'Next.js', 'Cadastros'],
  },
  {
    number: 4,
    title: 'OAuth e Cliente',
    description: 'Autenticação com OAuth e o fluxo completo de cadastro de clientes.',
    icon: 'Users',
    href: '/docs/OAuth_e_cliente/introducao',
    topics: ['OAuth', 'Google', 'Clientes'],
  },
  {
    number: 5,
    title: 'Ordens de Serviço, RBAC e Infra',
    description: 'Permissões de acesso, cadastro e gestão de ordens de serviço e infraestrutura como código.',
    icon: 'Monitor',
    href: '/docs/ordem_de_servico_e_rbac/introducao',
    topics: ['RBAC', 'Ordens de serviço', 'CI/CD'],
  },
  {
    number: 6,
    title: 'Peças, Modelos e Atribuição',
    description: 'Cadastro de peças, serviços e fornecedores, catálogo de modelos e atribuição de OS por setor.',
    icon: 'Hammer',
    href: '/docs/pecas_modelos_e_atribuicao/introducao',
    topics: ['Peças', 'Modelos', 'Sessões'],
  },
];
