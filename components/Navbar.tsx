import React, { useState } from 'react';
import { NavLink as RouterNavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, EXTERNAL_LINKS } from '../constants';
import { Theme } from '../types';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b backdrop-blur-md bg-white/70 dark:bg-dark-bg/80 border-light-border dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('/')}
          className="cursor-pointer group flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center rounded-sm transition-transform group-hover:rotate-90 duration-500">
             <span className="text-white dark:text-black font-bold text-lg">A</span>
          </div>
          <span className="text-xl font-bold tracking-tight dark:text-white">
            ponto<span className="text-brand"> Dev</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <div
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`cursor-pointer text-sm font-medium transition-colors hover:text-brand ${
                location.pathname === link.path 
                  ? 'text-brand' 
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              {link.label}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-4 border-r border-neutral-200 dark:border-neutral-800 pr-6">
             {EXTERNAL_LINKS.map(link => (
               <a 
                key={link.label}
                href={link.url}
                className="text-xs font-medium text-neutral-500 hover:text-brand flex items-center gap-1 transition-colors"
               >
                 {link.label}
                 <ArrowUpRight size={10} />
               </a>
             ))}
          </div>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
           <button
            onClick={toggleTheme}
            className="p-2 text-neutral-600 dark:text-neutral-400"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-neutral-900 dark:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white dark:bg-dark-surface border-b border-light-border dark:border-dark-border py-8 px-6 flex flex-col gap-6 shadow-2xl animate-in slide-in-from-top-5 duration-200">
          {NAV_LINKS.map((link) => (
            <div
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`text-lg font-medium ${
                location.pathname === link.path 
                  ? 'text-brand' 
                  : 'text-neutral-600 dark:text-neutral-300'
              }`}
            >
              {link.label}
            </div>
          ))}
          <div className="h-px bg-neutral-200 dark:bg-neutral-800 my-2" />
          <div className="flex flex-col gap-3">
             {EXTERNAL_LINKS.map(link => (
               <a 
                key={link.label}
                href={link.url}
                className="text-sm font-medium text-neutral-500 hover:text-brand flex items-center gap-2"
               >
                 {link.label}
                 <ArrowUpRight size={12} />
               </a>
             ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;