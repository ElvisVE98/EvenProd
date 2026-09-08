import React, { useState, useEffect } from 'react';
import { Menu, X, CalendarDays, ArrowUpRight } from 'lucide-react';

/**
 * Navbar - Floating Glass Container de Alto Nivel (UI/UX Senior)
 * Flota de forma transparente sobre la pantalla completa del Hero y se adapta fluidamente al scroll.
 */
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500 py-3 sm:py-4 px-4 sm:px-8">
      <div
        className={`max-w-7xl mx-auto rounded-2xl sm:rounded-full px-5 sm:px-8 py-3 transition-all duration-500 flex items-center justify-between ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-2xl text-slate-900'
            : 'bg-slate-950/60 backdrop-blur-xl border border-white/20 shadow-2xl text-white'
        }`}
      >
        
        {/* Logo de Marca Flotante */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-royal-700 flex items-center justify-center text-white shadow-lg shadow-royal-700/40 group-hover:scale-105 transition-transform duration-300">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className={`font-display text-xl sm:text-2xl font-black tracking-tight leading-none transition-colors ${
              isScrolled ? 'text-slate-900' : 'text-white'
            }`}>
              Evenprod
            </span>
            <span className={`text-[9px] uppercase font-bold tracking-widest mt-0.5 transition-colors ${
              isScrolled ? 'text-royal-700' : 'text-royal-300'
            }`}>
              Event Production
            </span>
          </div>
        </a>

        {/* Menú de Navegación para Escritorio */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className={`flex items-center gap-6 text-xs font-bold uppercase tracking-wider transition-colors ${
            isScrolled ? 'text-slate-800' : 'text-slate-100'
          }`}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`hover:text-royal-500 transition-colors duration-300 py-1 relative group ${
                    isScrolled ? 'hover:text-royal-700' : 'hover:text-royal-300'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-royal-500 group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center pl-2">
            <a
              href="#contacto"
              className="px-6 py-2.5 rounded-full bg-royal-700 hover:bg-royal-800 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-royal-700/30 hover:shadow-royal-700/50 hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
            >
              <span>Cotizar Evento</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </nav>

        {/* Menú Móvil */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className={`p-2.5 rounded-xl transition-colors ${
              isScrolled ? 'bg-slate-100 text-slate-900' : 'bg-white/10 text-white backdrop-blur-md'
            }`}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Menú Desplegable Móvil */}
      {isMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-slate-950/95 backdrop-blur-xl border border-white/20 p-6 space-y-3 shadow-2xl text-white">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-100 hover:bg-white/10"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setIsMenuOpen(false)}
            className="block w-full text-center px-5 py-3 rounded-full bg-royal-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg"
          >
            Cotizar Evento
          </a>
        </div>
      )}
    </header>
  );
};