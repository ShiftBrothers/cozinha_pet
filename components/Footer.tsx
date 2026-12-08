import React from 'react';
import { Logo } from './Logo';
import { Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, WHATSAPP_URL } from '../config/site';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-8 px-4 sm:px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Alimentação natural para cães em Curitiba e Região Metropolitana, com ingredientes grau humano e cardápios validados por médicas veterinárias.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram CozinhaPet"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-blue flex items-center justify-center transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-4">Navegação</p>
            <ul className="space-y-2">
              {[
                { label: 'Início', href: '/' },
                { label: 'Como Funciona', href: '/como-funciona' },
                { label: 'Calculadora de Porções', href: '/calculadora' },
                { label: 'Cardápios', href: '/cardapios' },
                { label: 'Kit Degustação', href: '/#kit-degustacao' },
                { label: 'Parceiros', href: '/#parceiros' },
                { label: 'Dicas', href: '/#conhecimento' },
                { label: 'Perguntas Frequentes', href: '/perguntas-frequentes' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-neutral-400 hover:text-white text-sm flex items-center gap-1 group transition-colors"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-neutral-300 mb-4">Contato</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-neutral-400 text-sm">
                <Phone size={15} className="mt-0.5 shrink-0 text-brand-blue" />
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-start gap-2 text-neutral-400 text-sm">
                <Mail size={15} className="mt-0.5 shrink-0 text-brand-blue" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">{EMAIL}</a>
              </li>
              <li className="flex items-start gap-2 text-neutral-400 text-sm">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-blue" />
                <span>Curitiba, PR — Entrega em toda Curitiba e RM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-neutral-500 text-xs">
            © <span suppressHydrationWarning>{currentYear}</span> CozinhaPet. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};