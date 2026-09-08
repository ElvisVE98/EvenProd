import React from 'react';
import { CalendarDays, Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

/**
 * Pie de página (Footer) - Estilo Editorial Moderno Outfit
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-royal-700 flex items-center justify-center text-white shadow-sm">
                <CalendarDays className="w-5 h-5" />
              </div>
              <span className="font-display text-2xl font-bold text-white tracking-tight">Evenprod</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Agencia de producción y organización de eventos de lujo. Creando experiencias de impacto con arquitectura espacial y ejecución técnica impecable.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 hover:bg-royal-700 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 hover:bg-royal-700 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 hover:bg-royal-700 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 hover:bg-royal-700 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white mb-4 border-b border-slate-800 pb-2 inline-block">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider font-semibold">
              {['Inicio', 'Nosotros', 'Servicios', 'Eventos', 'Contacto'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-royal-400 transition-colors flex items-center gap-1.5">
                    <span className="text-royal-500">▸</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white mb-4 border-b border-slate-800 pb-2 inline-block">
              Servicios Especializados
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              {['Eventos Corporativos', 'Bodas de Autor', 'Conferencias & Cumbres', 'Celebraciones Privadas', 'Galas & Premiaciones'].map((service) => (
                <li key={service}>
                  <a href="#servicios" className="hover:text-royal-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white mb-4 border-b border-slate-800 pb-2 inline-block">
              Dirección Ejecutiva
            </h3>
            <ul className="space-y-3 text-xs text-slate-400 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-royal-500 shrink-0 mt-0.5" />
                <span>Av. Las Condes 1234, Oficina 502, Santiago</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-royal-500 shrink-0" />
                <span>+56 9 9247 8731</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-royal-500 shrink-0" />
                <span>info@evenprod.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Evenprod. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
