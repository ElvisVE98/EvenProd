import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Nosotros } from './components/sections/Nosotros';
import { Servicios } from './components/sections/Servicios';
import { Eventos } from './components/sections/Eventos';
import { Contacto } from './components/sections/Contacto';
import { Footer } from './components/layout/Footer';

/**
 * Componente Raíz de Evenprod.
 * Aplicación estructurada exclusivamente en colores claros con secciones diferenciadas por degradados.
 */
export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Navbar con comportamiento transparente sobre Hero */}
      <Navbar />

      {/* Secciones de la Landing Page */}
      <main>
        <Hero />
        <Nosotros />
        <Servicios />
        <Eventos />
        <Contacto />
      </main>

      {/* Pie de página */}
      <Footer />
    </div>
  );
};

export default App;
