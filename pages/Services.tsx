import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Monitor, Layout, Zap, 
  Compass, Share2, BarChart2,
  Settings, PenTool, UserCheck,
  ArrowRight, FileCode, User, MapPin,
  Search, Lightbulb, Server, FolderOpen,
  Palette, MousePointer, Eye, Smartphone,
  AlignLeft, Wrench, RefreshCw, Bug, Puzzle
} from 'lucide-react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const navigate = useNavigate();

  const serviceCategories = [
    {
      title: "Desenvolvimento Web Essencial",
      description: "Soluções sólidas, diretas e com domínio técnico para sua presença digital.",
      items: [
        {
          title: "Sites Institucionais",
          description: "Plataformas profissionais que representam a autoridade da sua marca.",
          icon: Monitor
        },
        {
          title: "Landing Pages",
          description: "Páginas de alta conversão focadas em campanhas e resultados.",
          icon: Layout
        },
        {
          title: "Portfólios Profissionais",
          description: "Apresentação visual impactante para freelancers e criativos.",
          icon: User
        },
        {
          title: "Páginas Locais",
          description: "Páginas de apresentação otimizadas para negócios locais.",
          icon: MapPin
        },
        {
          title: "Ajustes em Sites",
          description: "Evolução visual e funcional de projetos existentes.",
          icon: FileCode
        }
      ]
    },
    {
      title: "Consultoria Tecnológica",
      description: "Orientação para quem quer começar a usar tecnologia no negócio.",
      items: [
        {
          title: "Orientação Digital",
          description: "Explicação clara sobre ferramentas, sistemas e aplicativos.",
          icon: Compass
        },
        {
          title: "Escolha de Soluções",
          description: "Auxílio para decidir qual tecnologia é ideal para você.",
          icon: Share2
        },
        {
          title: "Planejamento Básico",
          description: "Roteiro inicial para digitalizar seu negócio com segurança.",
          icon: BarChart2
        },
        {
          title: "Análise de Presença",
          description: "Diagnóstico inicial de como sua marca aparece online.",
          icon: Search
        },
        {
          title: "Melhorias Acessíveis",
          description: "Indicações de mudanças simples com alto impacto.",
          icon: Lightbulb
        }
      ]
    },
    {
      title: "Estrutura Digital",
      description: "Serviços rápidos e eficientes para criar uma base sólida.",
      items: [
        {
          title: "Setup Inicial",
          description: "Configuração de domínio, hospedagem e e-mail profissional.",
          icon: Server
        },
        {
          title: "Organização Digital",
          description: "Estruturação da sua presença em diferentes canais.",
          icon: FolderOpen
        },
        {
          title: "Identidade Visual Simples",
          description: "Definição de cores, tipografia e mood visual para a marca.",
          icon: Palette
        },
        {
          title: "Ferramentas Essenciais",
          description: "Configuração de Google Meu Negócio, WhatsApp Business, etc.",
          icon: Settings
        }
      ]
    },
    {
      title: "Otimização e Ajustes",
      description: "Refinamento para sites lentos, desatualizados ou desorganizados.",
      items: [
        {
          title: "Performance",
          description: "Melhoria de velocidade e tempo de carregamento.",
          icon: Zap
        },
        {
          title: "UX e Navegação",
          description: "Ajustes para melhorar a experiência do visitante.",
          icon: MousePointer
        },
        {
          title: "Correções Visuais",
          description: "Resolução de problemas de layout e alinhamento.",
          icon: Eye
        },
        {
          title: "Mobile First",
          description: "Aprimoramento da responsividade para celulares.",
          icon: Smartphone
        },
        {
          title: "Organização de Conteúdo",
          description: "Estruturação lógica das informações do site.",
          icon: AlignLeft
        }
      ]
    },
    {
      title: "Suporte Técnico Inicial",
      description: "Pequenos reparos e manutenção essencial.",
      items: [
        {
          title: "Pequenos Reparos",
          description: "Consertos rápidos em funcionalidades quebradas.",
          icon: Wrench
        },
        {
          title: "Atualizações Simples",
          description: "Updates de conteúdo, imagens ou textos.",
          icon: RefreshCw
        },
        {
          title: "Configuração de Plugins",
          description: "Instalação de extensões básicas para funcionalidades extras.",
          icon: Puzzle
        },
        {
          title: "Correção de Bugs",
          description: "Resolução de erros leves que atrapalham a navegação.",
          icon: Bug
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="py-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand font-mono font-bold tracking-widest text-sm uppercase mb-4"
          >
            Nossas Soluções
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6"
          >
            Catálogo de Serviços
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-lg"
          >
            Organizamos nossa expertise em cinco pilares fundamentais para cobrir desde a concepção até a manutenção da sua estrutura digital.
          </motion.p>
        </div>

        {/* Services Categories */}
        <div className="space-y-24">
          {serviceCategories.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-neutral-200 dark:border-neutral-800 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
                    <span className="w-2 h-8 bg-brand rounded-sm"></span>
                    {category.title}
                  </h3>
                </div>
                <p className="text-neutral-500 dark:text-neutral-500 mt-2 md:mt-0 font-medium">
                  {category.description}
                </p>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={itemIndex}
                      whileHover={{ y: -5 }}
                      className="group relative bg-white dark:bg-dark-surface border border-neutral-200 dark:border-neutral-800 hover:border-brand/50 dark:hover:border-brand/50 rounded-sm p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-[0_4px_20px_-5px_rgba(57,255,20,0.15)]"
                    >
                      <div>
                        <div className="w-12 h-12 mb-6 rounded-sm bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center group-hover:bg-brand/10 transition-colors duration-300">
                          <Icon className="w-6 h-6 text-brand transition-colors" />
                        </div>
                        <h4 className="text-lg font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-brand transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-6">
                          {item.description}
                        </p>
                      </div>

                      <div 
                        onClick={() => navigate('/contato')}
                        className="cursor-pointer flex items-center gap-2 text-xs font-bold text-neutral-400 group-hover:text-brand transition-colors uppercase tracking-wider"
                      >
                        Saiba mais
                        <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="mt-24 p-8 md:p-12 bg-neutral-900 dark:bg-brand/5 rounded-sm border border-neutral-800 dark:border-brand/20 relative overflow-hidden text-center">
           <div className="relative z-10">
             <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
               Não encontrou exatamente o que precisa?
             </h2>
             <p className="text-neutral-400 mb-8 max-w-2xl mx-auto">
               Desenvolvemos soluções personalizadas. Entre em contato e conte-nos sobre o seu desafio.
             </p>
             <button 
                onClick={() => navigate('/contato')}
                className="inline-flex items-center px-8 py-4 bg-brand hover:bg-brand-dim text-black font-bold rounded-sm transition-all shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_rgba(57,255,20,0.5)]"
             >
                Falar com Consultor
             </button>
           </div>
           {/* Background decorative elements */}
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand/5 via-transparent to-transparent opacity-50"></div>
        </div>

      </div>
    </div>
  );
};

export default Services;