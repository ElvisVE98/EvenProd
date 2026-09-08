# Evenprod - Agencia de Producción & Organización de Eventos

> **Landing Page de Alto Impacto Visual y Arquitectura Web Senior**  
> Diseñada para posicionar a **Evenprod** como líder en la organización de bodas de autor, eventos corporativos ejecutivos, cumbres tecnológicas y celebraciones de lujo.

---

## 🚀 Tecnologías Utilizadas

* **React 18:** Librería principal para la construcción de interfaces declarativas y componentes reutilizables.
* **TypeScript:** Tipado estático riguroso para asegurar la integridad de datos, autocompletado y prevención de errores en desarrollo.
* **Vite 6:** Empaquetador de módulos ultrarrápido con HMR (Hot Module Replacement) instantáneo y builds altamente optimizados.
* **Tailwind CSS:** Framework de CSS utility-first utilizado para crear sistemas de diseño Bento Grid, Glassmorphism, micro-animaciones y layouts fluidos.
* **Lucide React:** Colección de íconos vectoriales modernos y ligeros.

---

## 📐 Arquitectura del Proyecto

El código fuente se encuentra estructurado bajo el principio de **Separación de Responsabilidades (Separation of Concerns)**, aislando la lógica de datos de la capa de presentación gráfica:

```text
EvenProd-main/
├── public/                     # Archivos estáticos (imágenes de eventos, favicon)
├── src/
│   ├── components/
│   │   ├── common/             # Componentes de interfaz globales
│   │   │   ├── Navbar.tsx      # Navegación flotante estilo Glassmorphism con indicador activo
│   │   │   ├── Footer.tsx      # Pie de página con accesos rápidos y branding
│   │   │   └── Modal.tsx       # Diálogo modal accesible con animación de entrada
│   │   └── sections/           # Secciones principales de la Landing Page
│   │       ├── Hero.tsx        # Pantalla completa (100vh) con imagen cinemática y tarjeta VIP
│   │       ├── Nosotros.tsx    # Sección editorial y Bento Grid de metodología en 4 fases
│   │       ├── Servicios.tsx   # Catálogo modular de soluciones audiovisuales y producción
│   │       ├── Eventos.tsx     # Portafolio interactivo con filtrado por categorías
│   │       ├── Contacto.tsx    # Sección con fondo Púrpura Real traslúcido
│   │       └── contacto/       # Subcomponentes del módulo de contacto
│   │           ├── ContactInfo.tsx  # Tarjeta de datos comerciales y horarios
│   │           └── ContactForm.tsx  # Formulario interactivo con validación de inputs
│   ├── data/
│   │   └── content.ts          # Fuente de datos centralizada y fuertemente tipada
│   ├── types/
│   │   └── index.ts            # Interfaces TypeScript (EventItem, Service, StatItem, etc.)
│   ├── App.tsx                 # Componente raíz de la aplicación
│   ├── index.css               # Estilos globales y utilidades de Tailwind CSS
│   └── main.tsx                # Punto de entrada de React en el DOM
├── index.html                  # Plantilla HTML con tipografía Google Font (Outfit / Inter)
├── package.json                # Configuración de dependencias y scripts de ejecución
└── vite.config.ts              # Configuración del servidor de desarrollo Vite
```

---

## ✨ Características y Pilares de Diseño UI/UX

1. **Hero Fullscreen (100vh):**
   * Cobertura visual completa al ingresar a la plataforma.
   * Imagen de fondo de alta resolución con capas de viñeta oscura que aseguran 100% de contraste en los textos blancos.
   * Tarjeta flotante inclinada **"Producción VIP / Servicio llave en mano"** y botones de llamados a la acción (CTA) destacados.

2. **Diseño Asimétrico & Bento Grid:**
   * Distribución modular de tarjetas con esquinas redondeadas (`rounded-3xl`), bordes ultrafinos semi-transparentes (`border-white/20`) y sombras profundas (`shadow-2xl`).

3. **Efectos Visuales Premium (Glassmorphism):**
   * Uso intensivo de fondos traslúcidos con desenfoque de fondo avanzado (`backdrop-blur-xl`), resaltados púrpuras reales (`royal-700` / `purple-900`) y micro-animaciones al pasar el cursor (`hover:-translate-y-1 hover:scale-[1.02]`).

4. **Desplazamiento Suave y Menú Adaptativo:**
   * Navegación fluida tipo cápsula flotante que conmuta su estilo al hacer scroll hacia abajo.
   * Menú desplegable optimizado para dispositivos móviles.

---

## 🛠️ Comandos de Desarrollo

### Instalar dependencias
```bash
npm install
```

### Iniciar servidor local de desarrollo
```bash
npm run dev
```
Accede a `http://localhost:5173` en tu navegador.

### Ejecutar verificación estática de tipos (TypeScript)
```bash
npx tsc --noEmit
```

### Compilar paquete optimizado para producción
```bash
npm run build
```
Los archivos optimizados para producción se generarán dentro de la carpeta `dist/`.

---

© 2026 **Evenprod**. Todos los derechos reservados.
