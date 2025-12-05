import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Github, Instagram, Linkedin } from 'lucide-react';
import { EXTERNAL_LINKS, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="w-full py-12 px-6 border-t border-light-border dark:border-dark-border bg-white dark:bg-dark-bg mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand Column */}
        <div>
           <span className="text-xl font-bold tracking-tight dark:text-white block mb-4">
            A<span className="text-brand">.Dev</span>
          </span>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xs leading-relaxed">
            Transformando ideias abstratas em produtos digitais concretos e escaláveis. Focados em qualidade técnica e design de impacto.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-neutral-900 dark:text-white text-sm uppercase tracking-wider">Navegação</h4>
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavigation(link.path)}
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-brand dark:hover:text-brand text-left w-fit transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ecosystem & Social Column */}
        <div className="flex flex-col gap-4">
           <h4 className="font-bold text-neutral-900 dark:text-white text-sm uppercase tracking-wider">Ecossistema</h4>
           <div className="flex flex-col gap-3">
              {EXTERNAL_LINKS.map(link => (
                <a 
                  key={link.label}
                  href={link.url}
                  className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-brand flex items-center gap-1 transition-colors w-fit"
                >
                  {link.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
           </div>
           
           {/*<div className="flex gap-4 mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800 w-fit">
              <a href="#" aria-label="LinkedIn" className="text-neutral-400 hover:text-brand transition-colors"><Linkedin size={18} /></a>
              <a href="#" aria-label="Instagram" className="text-neutral-400 hover:text-brand transition-colors"><Instagram size={18} /></a>
              <a href="#" aria-label="Github" className="text-neutral-400 hover:text-brand transition-colors"><Github size={18} /></a>
           </div>*/}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-neutral-100 dark:border-neutral-900 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400 gap-4">
        <p>© {new Date().getFullYear()} A.Dev Solutions. Todos os direitos reservados.</p>
        <p className="flex items-center gap-1">
          Parte do ecossistema <span className="text-brand font-semibold">Aponto</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;