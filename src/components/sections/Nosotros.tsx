import React from 'react';
import { UserCheck, Award, Headphones, HeartHandshake } from 'lucide-react';
import { statsData } from '../../data/content';

/**
 * Sección Nosotros - Diseño Editorial de Alto Impacto
 * Inicio limpio al hacer scroll (sin superposición que corte el Hero full-screen).
 */
export const Nosotros: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Concepción & Dirección Creativa',
      description: 'Definición conceptual, diseño espacial en 3D y narrativa adaptada a la marca.',
    },
    {
      num: '02',
      title: 'Ingeniería & Logística Ejecutiva',
      description: 'Coordinación de proveedores elite, recintos exclusivos y temporización.',
    },
    {
      num: '03',
      title: 'Producción Técnica & Escenografía',
      description: 'Iluminación de autor, ingeniería en sonido HD e infraestructura audiovisual.',
    },
    {
      num: '04',
      title: 'Ejecución en Vivo & Dirección VIP',
      description: 'Supervisión presencial en tiempo real con directores de evento dedicados.',
    },
  ];

  const iconMap: Record<string, React.ReactNode> = {
    UserCheck: <UserCheck className="w-6 h-6 text-royal-700" />,
    Award: <Award className="w-6 h-6 text-royal-700" />,
    Headphones: <Headphones className="w-6 h-6 text-royal-700" />,
    HeartHandshake: <HeartHandshake className="w-6 h-6 text-royal-700" />,
  };

  return (
    <section id="nosotros" className="relative py-24 bg-gradient-to-b from-purple-100/90 via-violet-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Panel Bento de Métricas */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-white border border-purple-200 shadow-2xl mb-20">
          {statsData.map((stat) => (
            <div
              key={stat.id}
              className="p-4 text-center space-y-1 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03]"
            >
              <div className="inline-flex p-3 rounded-2xl bg-purple-100 shadow-sm mb-2">
                {iconMap[stat.iconName]}
              </div>
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 block">
                {stat.value}
              </span>
              <span className="text-xs text-slate-700 font-bold uppercase tracking-wider block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Encabezado Editorial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="px-3.5 py-1 rounded-md bg-royal-700 text-white text-xs font-bold uppercase tracking-widest shadow-sm">
              Metodología de Excelencia
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08]">
              Diseño de autor para <br />
              <span className="font-light text-royal-700">eventos memorables</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
              Combinamos la precisión de la arquitectura corporativa con la alta producción de eventos de lujo. Más de 15 años de experiencia ejecutiva garantizan el éxito de tu proyecto.
            </p>
          </div>
        </div>

        {/* Bento Grid por Fases */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-200 shadow-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:scale-[1.02] hover:border-royal-400 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <span className="font-display text-4xl font-black text-royal-700 block">
                  {step.num}
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-royal-700 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <span>Fase {idx + 1}</span>
                <span className="text-royal-700 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};