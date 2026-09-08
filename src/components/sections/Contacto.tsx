import React from 'react';
import { ContactInfo } from './contacto/ContactInfo';
import { ContactForm } from './contacto/ContactForm';

/**
 * Sección Contacto - Fondo Púrpura Real Vibrante con Efecto Glassmorphism Cristalino.
 */
export const Contacto: React.FC = () => {
  return (
    <section id="contacto" className="py-24 bg-gradient-to-br from-royal-900 via-purple-900 to-indigo-950 text-white transition-colors duration-300 relative overflow-hidden">
      
      {/* Esferas de luz ambiental para potenciar el desenfoque traslúcido de cristal */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-royal-500/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="px-3.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest shadow-sm">
            Contacto & Cotizaciones
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
            Diseñemos juntos tu <br />
            <span className="font-light text-royal-300">próximo gran evento</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-xl">
            Cuéntanos la visión de tu proyecto y nuestro equipo de dirección ejecutiva elaborará una propuesta a medida.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

      </div>
    </section>
  );
};