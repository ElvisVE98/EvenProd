import React, { useEffect } from 'react';
import { X, Calendar, MapPin, Tag } from 'lucide-react';
import { EventItem } from '../../types';

interface ModalProps {
  event: EventItem | null;
  onClose: () => void;
}

/**
 * Componente Modal (Lightbox) para mostrar los detalles y la imagen completa de un evento.
 */
export const Modal: React.FC<ModalProps> = ({ event, onClose }) => {
  // Cerrar al presionar la tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (event) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón de cierre */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-sm transition-all duration-200 focus:outline-none"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Contenedor de la imagen */}
          <div className="relative h-64 md:h-auto min-h-[300px] bg-slate-950">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-600 text-white shadow-lg">
              <Tag className="w-3.5 h-3.5" />
              {event.category}
            </span>
          </div>

          {/* Detalles del evento */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {event.title}
              </h3>
              
              <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                {event.date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-brand-500" />
                    {event.date}
                  </span>
                )}
                {event.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-brand-500" />
                    {event.location}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {event.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <a
                href="#contacto"
                onClick={onClose}
                className="w-full sm:w-auto text-center px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white font-medium text-sm shadow-md hover:shadow-brand-500/20 hover:scale-[1.02] transition-all"
              >
                Organizar Evento Similar
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
