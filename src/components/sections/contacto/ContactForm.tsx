import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { ContactFormData } from '../../../types';

/**
 * Formulario de contacto con efecto Glassmorphism cristalino sobre el fondo Púrpura Real.
 */
export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    nombre: '',
    email: '',
    telefono: '',
    tipoEvento: '',
    mensaje: '',
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const errs: Partial<ContactFormData> = {};
    if (formData.nombre.trim().length < 3) errs.nombre = 'Mínimo 3 caracteres.';
    if (!formData.email.includes('@')) errs.email = 'Correo electrónico inválido.';
    if (formData.telefono && (isNaN(Number(formData.telefono)) || formData.telefono.length < 8)) {
      errs.telefono = 'Teléfono inválido (mín. 8 dígitos).';
    }
    if (!formData.tipoEvento) errs.tipoEvento = 'Selecciona un tipo de evento.';
    if (formData.mensaje.trim().length < 10) errs.mensaje = 'Escribe un mensaje de al menos 10 caracteres.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ nombre: '', email: '', telefono: '', tipoEvento: '', mensaje: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 600);
  };

  const inputStyle = (hasErr?: string) =>
    `w-full px-4 py-3.5 rounded-xl text-xs sm:text-sm bg-white/10 backdrop-blur-md border text-white font-medium placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:bg-white/20 transition-all duration-300 ${
      hasErr ? 'border-red-400 focus:ring-red-300' : 'border-white/25 focus:ring-royal-400'
    }`;

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/25 shadow-2xl rounded-3xl p-8 sm:p-10 space-y-6 text-white">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-royal-300 block mb-2">
          Presupuesto & Cotización
        </span>
        <h3 className="font-display text-2xl font-bold text-white">
          Inicia tu Proyecto
        </h3>
      </div>

      {isSubmitted && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 backdrop-blur-md flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <p className="text-xs font-bold">¡Solicitud recibida! Nuestro equipo se pondrá en contacto contigo en breve.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">Nombre Completo *</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} placeholder="Ej. Carlos Mendoza" className={inputStyle(errors.nombre)} />
            {errors.nombre && <p className="text-xs text-red-300 mt-1 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/>{errors.nombre}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">Correo Electrónico *</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="ejemplo@empresa.com" className={inputStyle(errors.email)} />
            {errors.email && <p className="text-xs text-red-300 mt-1 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/>{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">Teléfono</label>
            <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="+56 9 8765 4321" className={inputStyle(errors.telefono)} />
            {errors.telefono && <p className="text-xs text-red-300 mt-1 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/>{errors.telefono}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">Tipo de Evento *</label>
            <select name="tipoEvento" value={formData.tipoEvento} onChange={handleChange} className={`${inputStyle(errors.tipoEvento)} text-slate-900 font-semibold bg-white/90`}>
              <option value="" disabled className="text-slate-900">Seleccionar tipo</option>
              <option value="Boda" className="text-slate-900">Boda de Autor</option>
              <option value="Evento Corporativo" className="text-slate-900">Evento Corporativo</option>
              <option value="Conferencia" className="text-slate-900">Conferencia / Cumbre</option>
              <option value="Celebracion" className="text-slate-900">Celebración Privada</option>
              <option value="Gala" className="text-slate-900">Gala de Premiación</option>
              <option value="Otro" className="text-slate-900">Otro</option>
            </select>
            {errors.tipoEvento && <p className="text-xs text-red-300 mt-1 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/>{errors.tipoEvento}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-200 mb-1.5">Mensaje o Breve Resumen *</label>
          <textarea name="mensaje" rows={3} value={formData.mensaje} onChange={handleChange} placeholder="Detalles de la fecha estimada, número de invitados y alcance deseado..." className={inputStyle(errors.mensaje)} />
          {errors.mensaje && <p className="text-xs text-red-300 mt-1 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/>{errors.mensaje}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-full bg-royal-700 hover:bg-royal-600 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-royal-700/50 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {isSubmitting ? 'Procesando...' : <><span>Enviar Cotización</span><Send className="w-4 h-4" /></>}
        </button>
      </form>
    </div>
  );
};