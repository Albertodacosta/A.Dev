import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code2, Zap, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col pt-20">
      {/* Hero Section */}
      <section className="flex-1 flex items-center relative overflow-hidden min-h-[calc(100vh-80px)]">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        
        {/* Glow Effects */}
        <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-brand/10 dark:bg-brand/5 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-brand/10 dark:bg-brand/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 py-12 md:py-24">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-brand/30 rounded-full bg-brand/5 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
              <span className="text-xs font-medium text-brand uppercase tracking-wider">Design & Tecnologia</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white mb-8 leading-tight"
            >
              Criamos soluções digitais que <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-600 neon-text-shadow">impulsionam ideias.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-10 max-w-2xl leading-relaxed"
            >
              Somos um estúdio de desenvolvimento focado em construir a ponte entre a criatividade abstrata e a engenharia precisa. Parte do ecossistema Aponto.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Button onClick={() => navigate('/servicos')}>
                Conhecer Serviços
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={() => navigate('/contato')}>
                Fale Conosco
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mini Feature Strip */}
      <section className="border-t border-neutral-100 dark:border-neutral-900 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Code2 className="text-brand" />, title: "Código Limpo", text: "Arquitetura escalável e moderna." },
              { icon: <Zap className="text-brand" />, title: "Alta Performance", text: "Otimização focada em velocidade." },
              { icon: <div className="w-6 h-6 border-2 border-brand rounded-sm flex items-center justify-center text-[10px] font-bold text-brand">UI</div>, title: "Pixel Perfect", text: "Design fiel em cada detalhe." },
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group cursor-default"
              >
                 <div className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-sm group-hover:scale-110 transition-transform duration-300">
                   {item.icon}
                 </div>
                 <div>
                   <h3 className="font-bold text-neutral-900 dark:text-white text-sm">{item.title}</h3>
                   <p className="text-xs text-neutral-500 dark:text-neutral-500">{item.text}</p>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-white dark:bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm font-mono font-bold text-brand-dim tracking-widest uppercase mb-4">
                Sobre a A.Dev
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
                Tecnologia acessível e design premium para quem empreende.
              </h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed mb-6">
                Somos uma unidade especializada da <strong>Aponto</strong>, criada para preencher a lacuna entre a alta tecnologia e o pequeno empreendedor.
              </p>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
                Acreditamos que todo negócio, independente do tamanho, merece uma presença digital robusta, elegante e funcional. Nossa missão é traduzir suas ideias em código e design, sem burocracia.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Foco no pequeno empreendedor',
                  'Design de alta fidelidade',
                  'Suporte técnico contínuo'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand" size={20} />
                    <span className="text-neutral-700 dark:text-neutral-200">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button onClick={() => navigate('/sobre')}>
                  Conheça a A.Dev
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={() => navigate('/servicos')}>
                  Nossos Serviços
                </Button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative z-10 border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-900 p-1 rounded-sm shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                 <div className="h-80 w-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 flex items-center justify-center overflow-hidden">
                    {/* Stylized Interface Mockup */}
                    <div className="w-3/4 h-3/4 border border-neutral-300 dark:border-white/5 rounded flex flex-col bg-white dark:bg-black shadow-inner p-4 gap-2">
                       <div className="flex gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-red-400"></div>
                          <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                          <div className="w-2 h-2 rounded-full bg-green-400"></div>
                       </div>
                       <div className="w-full h-2 bg-neutral-100 dark:bg-white/10 rounded"></div>
                       <div className="w-2/3 h-2 bg-neutral-100 dark:bg-white/10 rounded"></div>
                       <div className="mt-4 grid grid-cols-2 gap-2">
                          <div className="h-16 bg-brand/10 rounded border border-brand/20"></div>
                          <div className="h-16 bg-neutral-100 dark:bg-white/5 rounded"></div>
                       </div>
                    </div>
                 </div>
              </div>
              {/* Decorative box behind */}
              <div className="absolute top-4 -right-4 w-full h-full border-2 border-brand/30 z-0 rounded-sm"></div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;