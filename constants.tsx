import { NavLink, ExternalLink, ServiceItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Serviços', path: '/servicos' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
];

export const EXTERNAL_LINKS: ExternalLink[] = [
  { label: 'Aponto', url: 'http://localhost:3000/' },
  { label: 'A.Tec', url: 'http://localhost:3002/' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Desenvolvimento de Sites',
    description: 'Criação de experiências web imersivas, performáticas e totalmente responsivas.',
    icon: 'code',
  },
  {
    id: '2',
    title: 'Consultoria Tecnológica',
    description: 'Análise estratégica para implementar as melhores ferramentas digitais no seu negócio.',
    icon: 'cpu',
  },
  {
    id: '3',
    title: 'Estrutura Digital',
    description: 'Apoio completo na arquitetura de sistemas e presença online escalável.',
    icon: 'layers',
  },
];