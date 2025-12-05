import React from 'react';
import { Target, Lightbulb, Share2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="py-16 md:py-24 border-b border-neutral-100 dark:border-neutral-800">
           <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
             Sobre a <span className="text-brand">A.Dev</span>
           </h1>
           <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
             Mais que desenvolvedores, somos arquitetos de soluções digitais. Nascemos com o propósito de elevar o padrão técnico e visual da web moderna.
           </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-16">
          
          <div className="space-y-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-px bg-brand"></span>
              O Propósito
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Acreditamos que a tecnologia deve ser invisível. O usuário deve sentir a fluidez, a rapidez e a beleza, sem se preocupar com a complexidade do código por trás. Nossa missão é criar interfaces que sejam intuitivas por natureza e poderosas por construção.
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Utilizamos as ferramentas mais modernas do mercado, focando em React, TypeScript e Design Systems escaláveis para garantir que cada projeto não seja apenas um site, mas um ativo digital duradouro.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
             {/* Abstract Cards */}
             <div className="p-6 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-dark-surface rounded-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-brand/10 rounded-bl-full transition-transform group-hover:scale-150 duration-500"></div>
                <Target className="text-brand mb-4 w-8 h-8" />
                <h3 className="font-bold text-lg dark:text-white mb-2">Precisão</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Cada pixel conta. Cada linha de código tem um propósito.</p>
             </div>

             <div className="p-6 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-dark-surface rounded-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-brand/10 rounded-bl-full transition-transform group-hover:scale-150 duration-500"></div>
                <Lightbulb className="text-brand mb-4 w-8 h-8" />
                <h3 className="font-bold text-lg dark:text-white mb-2">Inovação Visual</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Design que desafia o convencional sem perder a usabilidade.</p>
             </div>
          </div>
        </div>

        {/* Ecosystem Section */}
        <div className="mt-12 p-8 md:p-12 bg-neutral-900 dark:bg-neutral-800 rounded-sm relative overflow-hidden">
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
             <div>
               <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                 <Share2 className="text-brand" />
                 Ecossistema Aponto
               </h3>
               <p className="text-neutral-400 max-w-lg">
                 A A.Dev atua como o braço de desenvolvimento e tecnologia do ecossistema Aponto, integrando-se perfeitamente com a A.Tec para oferecer soluções 360º.
               </p>
             </div>
             <div className="flex gap-4">
               <div className="text-center px-6 py-3 border border-neutral-700 rounded-sm">
                 <span className="block text-brand font-bold text-xl">A.Dev</span>
                 <span className="text-xs text-neutral-500 uppercase">Tech</span>
               </div>
               <div className="w-px h-12 bg-neutral-700 self-center"></div>
               <div className="text-center px-6 py-3 border border-neutral-700 rounded-sm opacity-50">
                 <span className="block text-white font-bold text-xl">A.Tec</span>
                 <span className="text-xs text-neutral-500 uppercase">Support</span>
               </div>
             </div>
           </div>
           
           {/* Background Pattern */}
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#39FF14 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        </div>

      </div>
    </div>
  );
};

export default About;