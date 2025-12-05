import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/Button';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert("Obrigado pelo contato! Entraremos em contato em breve.");
    setFormState({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-12">
          
          {/* Info Side */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
              Pronto para dar vida à sua <span className="text-brand">ideia digital?</span>
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-12 max-w-md">
              Seja para iniciar um novo projeto ou renovar sua presença atual, estamos prontos para colaborar.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-sm text-brand">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white">Email</h3>
                  <p className="text-neutral-500 dark:text-neutral-400">aponto.business@gmail.com</p> 
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-sm text-brand">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white">Telefone / WhatsApp</h3>
                  <p className="text-neutral-500 dark:text-neutral-400">+55 (21) 99175-9712</p>
                  {/* <p className="text-sm text-neutral-400 mt-1">Seg-Sex, 9h às 18h</p> */}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-sm text-brand">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white">Escritório</h3>
                  <p className="text-neutral-500 dark:text-neutral-400">Rio de Janeiro, RJ</p>
                  <p className="text-sm text-neutral-400 mt-1">Atendimento global remoto.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white dark:bg-dark-surface p-8 md:p-10 border border-neutral-200 dark:border-neutral-800 rounded-sm shadow-2xl shadow-neutral-200/50 dark:shadow-black/50 relative">
            
            {/* Decorative Neon Line */}
            <div className="absolute top-0 right-10 w-20 h-1 bg-brand"></div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Seu Nome</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-neutral-50 dark:bg-black border border-neutral-300 dark:border-neutral-700 rounded-sm px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                  placeholder="Como devemos te chamar?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Seu Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-neutral-50 dark:bg-black border border-neutral-300 dark:border-neutral-700 rounded-sm px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                  placeholder="nome@exemplo.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Mensagem</label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full bg-neutral-50 dark:bg-black border border-neutral-300 dark:border-neutral-700 rounded-sm px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all resize-none"
                  placeholder="Conte um pouco sobre o seu projeto..."
                />
              </div>

              <Button type="submit" className="w-full mt-4">
                Enviar Mensagem
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;