import React from 'react';
import { Briefcase, Heart, Mic, PartyPopper, GraduationCap, Utensils, ArrowUpRight, Check } from 'lucide-react';
import { serviciosData } from '../../data/content';

const serviceIcons: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-7 h-7 text-white" />,
  Heart: <Heart className="w-7 h-7 text-white" />,
  Mic: <Mic className="w-7 h-7 text-white" />,
  PartyPopper: <PartyPopper className="w-7 h-7 text-white" />,
  GraduationCap: <GraduationCap className="w-7 h-7 text-white" />,
  Utensils: <Utensils className="w-7 h-7 text-white" />,
};

/**
 * Sección Servicios - Rediseño de Lujo en Fondo Oscuro de Gran Contraste
 * Bento Grid Modular con azulejos de iconos en color Púrpura Real #6d28d9.
 */
export const Servicios: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="px-3.5 py-1 rounded-md bg-royal-700 text-white text-xs font-bold uppercase tracking-widest shadow-md">
            Catálogo de Servicios
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.08]">
            Producción integral para <br />
            <span className="font-light text-royal-300">marcas & momentos únicos</span>
          </h2>
        </div>

        {/* Bento Grid Modular en Fondo Oscuro de Lujo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviciosData.map((servicio, idx) => {
            const isWide = idx === 0 || idx === 5;

            return (
              <div
                key={servicio.id}
                className={`group p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:border-royal-500 hover:scale-[1.02] flex flex-col justify-between ${
                  isWide ? 'lg:col-span-2 bg-gradient-to-br from-slate-900 via-slate-900 to-royal-950/60 border-royal-900/80' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    {/* Contenedor de Icono Destacado con Sombra Flotante */}
                    <div className="w-14 h-14 rounded-2xl bg-royal-700 shadow-lg shadow-royal-700/40 border border-royal-500/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {serviceIcons[servicio.iconName]}
                    </div>
                    <span className="text-xs font-mono text-royal-400 font-bold">0{idx + 1}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-royal-300 transition-colors">
                    {servicio.title}
                  </h3>
                  <p className="text-sm text-slate-300 font-normal leading-relaxed mb-8">
                    {servicio.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    {servicio.features.map((feat, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700"
                      >
                        <Check className="w-3 h-3 text-royal-400" />
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-end pt-2">
                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-1 text-xs font-bold text-royal-300 hover:text-white hover:underline uppercase tracking-wider group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Solicitar Propuesta</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
