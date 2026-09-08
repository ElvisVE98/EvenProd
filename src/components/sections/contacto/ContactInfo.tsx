import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { contactoInfoData } from '../../../data/content';

/**
 * Información de contacto en tarjeta Glassmorphic sobre el fondo Púrpura Real.
 */
export const ContactInfo: React.FC = () => {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/25 shadow-2xl rounded-3xl p-8 sm:p-10 space-y-8 text-white">
      
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-royal-300 block mb-2">
          Atención Directa
        </span>
        <h3 className="font-display text-2xl font-bold text-white">
          Información de Contacto
        </h3>
      </div>

      <p className="text-xs sm:text-sm text-slate-200 font-normal leading-relaxed">
        Nuestro equipo de dirección ejecutiva está disponible para atender requerimientos de producción y coordinación de recintos.
      </p>

      <div className="space-y-4">
        <a
          href={`tel:${contactoInfoData.telefono}`}
          className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all group"
        >
          <div className="p-3 rounded-xl bg-royal-700 text-white shadow-md">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-royal-300 uppercase tracking-widest block">Línea Directa</span>
            <span className="text-sm font-bold text-white">{contactoInfoData.telefono}</span>
          </div>
        </a>

        <a
          href={`mailto:${contactoInfoData.email}`}
          className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all group"
        >
          <div className="p-3 rounded-xl bg-royal-700 text-white shadow-md">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-royal-300 uppercase tracking-widest block">Correo Electrónico</span>
            <span className="text-sm font-bold text-white">{contactoInfoData.email}</span>
          </div>
        </a>

        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md">
          <div className="p-3 rounded-xl bg-royal-700 text-white shadow-md">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-royal-300 uppercase tracking-widest block">Oficinas Centrales</span>
            <span className="text-xs sm:text-sm font-semibold text-white">{contactoInfoData.direccion}</span>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-white/20 space-y-3">
        <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider">
          <Clock className="w-4 h-4 text-royal-300" />
          <span>Horario Comercial</span>
        </div>
        <ul className="space-y-2 text-xs">
          {contactoInfoData.horarios.map((h, i) => (
            <li key={i} className="flex justify-between items-center text-slate-200 font-medium">
              <span>{h.dias}</span>
              <span className="font-bold text-white">{h.horas}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};