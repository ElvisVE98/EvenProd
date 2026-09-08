import React, { useState } from 'react';
import { eventosData } from '../../data/content';
import { EventItem, EventCategory } from '../../types';
import { Modal } from '../layout/Modal';
import { Calendar, ArrowUpRight } from 'lucide-react';

/**
 * Sección Galería de Eventos - Fondo Lavanda Suave & Portafolio Bento
 */
export const Eventos: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('Todos');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const categories: EventCategory[] = ['Todos', 'Bodas', 'Corporativo', 'Conferencias', 'Celebraciones', 'Galas'];

  const filteredEvents = activeCategory === 'Todos'
    ? eventosData
    : eventosData.filter((item) => item.category === activeCategory);

  return (
    <section id="eventos" className="py-24 bg-gradient-to-br from-purple-100/80 via-indigo-50 to-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="px-3.5 py-1 rounded-md bg-royal-700 text-white text-xs font-bold uppercase tracking-widest shadow-sm">
              Portafolio de Autor
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08]">
              Galería de producciones <br />
              <span className="font-light text-royal-700">destacadas</span>
            </h2>
          </div>

          {/* Filtros */}
          <div className="lg:col-span-5 flex flex-wrap gap-2 justify-start lg:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                type="button"
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ease-out hover:-translate-y-0.5 ${activeCategory === cat
                    ? 'bg-royal-700 text-white shadow-md scale-105'
                    : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-100'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((evento, index) => {
            const isFeatured = index === 0;

            return (
              <div
                key={evento.id}
                onClick={() => setSelectedEvent(evento)}
                className={`group cursor-pointer rounded-3xl overflow-hidden bg-white border border-purple-200 shadow-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:scale-[1.02] flex flex-col justify-between ${isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
              >
                <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-900">
                  <img
                    src={evento.imageUrl}
                    alt={evento.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-royal-700 text-white shadow-md">
                    {evento.category}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-200 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-royal-300" />
                      {evento.date || 'Producción Reciente'}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mb-2 group-hover:text-royal-700 transition-colors">
                      {evento.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium line-clamp-2 leading-relaxed">
                      {evento.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-royal-700">
                    <span>Ver Caso de Estudio</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Modal event={selectedEvent} onClose={() => setSelectedEvent(null)} />

      </div>
    </section>
  );
};
