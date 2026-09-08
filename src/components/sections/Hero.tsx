import React from 'react';
import { ArrowUpRight, Award, Star, CheckCircle2, ChevronDown } from 'lucide-react';

/**
 * Sección Hero Full-Screen (100vh) de Impacto Absoluto.
 * Ocupa el 100% de la ventana al ingresar. Al desplazar la pantalla hacia abajo se revelan las siguientes secciones.
 */
export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative h-screen min-h-screen w-full flex flex-col justify-between pt-28 pb-8 overflow-hidden bg-slate-950">
      
      {/* Imagen Completa de Fondo en Capa Absoluta z-0 */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/evento_1.jpg"
          alt="Producción de eventos Evenprod"
          className="w-full h-full object-cover opacity-75 scale-105"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=2000";
          }}
        />
        {/* Capas de Viñeta Oscura para legibilidad 100% de texto blanco */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/80 z-10" />
      </div>

      {/* Spacer superior para centrar verticalmente */}
      <div className="hidden sm:block" />

      {/* Contenido Principal z-20 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            
            {/* Insignia Flotante */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest shadow-xl animate-fade-in">
              <Award className="w-4 h-4 text-royal-400" />
              <span>Agencia de Producción & Organización de Eventos</span>
            </div>

            {/* Titular Masivo en Tipografía Outfit */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.05]">
              Creamos <br />
              <span className="font-light text-royal-300">experiencias</span> <br />
              inolvidables.
            </h1>

            {/* Subtítulo */}
            <p className="text-base sm:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl">
              Diseño espacial, producción técnica e ingeniería de logística para bodas de lujo, eventos corporativos ejecutivos y celebraciones exclusivas.
            </p>

            {/* Botones de Acción (Ligeramente más grandes) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#contacto"
                className="px-10 py-5 rounded-full bg-royal-700 hover:bg-royal-800 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-royal-700/40 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group"
              >
                <span>Cotizar Mi Evento</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#eventos"
                className="px-10 py-5 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/30 font-bold text-xs uppercase tracking-widest transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] text-center shadow-lg"
              >
                Ver Galería de Eventos
              </a>
            </div>

            {/* Reseñas y Garantía */}
            <div className="pt-6 border-t border-white/20 flex flex-wrap items-center gap-6 text-xs text-slate-200 font-medium">
              <div className="flex items-center gap-1.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="ml-1 font-bold text-white text-sm">5.0</span>
              </div>
              <span className="text-white/40">|</span>
              <span className="font-bold text-white">+500 Eventos Realizados</span>
              <span className="text-white/40">|</span>
              <span className="font-bold text-white">Atención 100% Personalizada</span>
            </div>

          </div>

          {/* Tarjeta Flotante Inclinada Asimétrica */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="p-8 rounded-3xl backdrop-blur-md bg-white/15 border border-white/30 shadow-2xl text-white space-y-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-royal-700 text-white shadow-md">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Producción VIP</h3>
                  <p className="text-xs text-slate-200">Servicio integral llave en mano</p>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/20 pt-4 text-xs text-slate-100 font-medium">
                <div className="flex justify-between">
                  <span className="text-slate-200">Diseño & Dirección 3D:</span>
                  <span className="font-bold text-white">Incluido</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-200">Audio e Iluminación HD:</span>
                  <span className="font-bold text-white">Incluido</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-200">Coordinación Presencial:</span>
                  <span className="font-bold text-white">100% Dedicada</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Indicador de Scroll animado centrado al pie del viewport */}
      <a
        href="#nosotros"
        className="relative z-20 text-white/80 hover:text-white flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-widest transition-colors animate-bounce cursor-pointer self-center"
        aria-label="Desplazar hacia abajo"
      >
        <span>Descubrir</span>
        <ChevronDown className="w-4 h-4" />
      </a>
    </section>
  );
};