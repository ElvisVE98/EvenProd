import { Service, EventItem, StatItem } from '../types';

/**
 * Datos estadísticos de la agencia.
 */
export const statsData: StatItem[] = [
  {
    id: '1',
    value: '500+',
    label: 'Eventos Realizados',
    iconName: 'UserCheck',
  },
  {
    id: '2',
    value: '15+',
    label: 'Años de Experiencia',
    iconName: 'Award',
  },
  {
    id: '3',
    value: '24/7',
    label: 'Soporte al Cliente',
    iconName: 'Headphones',
  },
  {
    id: '4',
    value: '100%',
    label: 'Clientes Satisfechos',
    iconName: 'HeartHandshake',
  },
];

/**
 * Catálogo completo de servicios ofrecidos por Evenprod.
 */
export const serviciosData: Service[] = [
  {
    id: '1',
    title: 'Eventos Corporativos',
    description: 'Conferencias, lanzamientos de productos, eventos de networking y teambuilding profesionales.',
    iconName: 'Briefcase',
    features: ['Producción ejecutiva', 'Planificación técnica', 'Gestión de recintos'],
  },
  {
    id: '2',
    title: 'Bodas de Ensueño',
    description: 'Planificación completa de bodas, desde ceremonias íntimas hasta celebraciones espectaculares.',
    iconName: 'Heart',
    features: ['Diseño floral y ambiental', 'Catering exclusivo', 'Coordinación del gran día'],
  },
  {
    id: '3',
    title: 'Conferencias y Seminarios',
    description: 'Organización de conferencias, seminarios y eventos educativos con tecnología de vanguardia.',
    iconName: 'Mic',
    features: ['Streaming en vivo', 'Sistemas de iluminación/audio', 'Acreditación & Apps'],
  },
  {
    id: '4',
    title: 'Celebraciones Especiales',
    description: 'Fiestas de cumpleaños, aniversarios y celebraciones privadas diseñadas a tu medida.',
    iconName: 'PartyPopper',
    features: ['Ambientación temática', 'Entretenimiento en vivo', 'Barra premium'],
  },
  {
    id: '5',
    title: 'Graduaciones Memorables',
    description: 'Ceremonias de graduación emotivas y elegantes que honran los logros de los estudiantes.',
    iconName: 'GraduationCap',
    features: ['Fotografía profesional', 'Escenografía personalizada', 'Recepción de gala'],
  },
  {
    id: '6',
    title: 'Galas y Cenas de Premiación',
    description: 'Eventos de gala elegantes, cenas benéficas y ceremonias de premiación exclusivas.',
    iconName: 'Utensils',
    features: ['Alfombra roja y photocall', 'Gastronomía de autor', 'Protocolo VIP'],
  },
];

/**
 * Galería de eventos pasados producidos por la agencia.
 */
export const eventosData: EventItem[] = [
  {
    id: '1',
    title: 'Boda Romántica en Viñedo',
    category: 'Bodas',
    imageUrl: '/images/boda.jpg',
    description: 'Celebración al aire libre con iluminación cálida, más de 200 invitados y ambientación botánica.',
    date: 'Diciembre 2024',
    location: 'Valle Central'
  },
  {
    id: '2',
    title: 'Cumbre Anual de Innovación Tech',
    category: 'Corporativo',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000',
    description: 'Conferencia ejecutiva con escenarios inmersivos en pantalla LED gigante y más de 800 asistentes.',
    date: 'Noviembre 2024',
    location: 'Centro de Convenciones'
  },
  {
    id: '3',
    title: 'Gala Anual de Caridad',
    category: 'Galas',
    imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=1000',
    description: 'Noche de gala con cena de 5 tiempos, subasta en vivo y presentaciones de orquesta filarmónica.',
    date: 'Octubre 2024',
    location: 'Hotel Grand Luxury'
  },
  {
    id: '4',
    title: 'Lanzamiento de Marca de Moda',
    category: 'Celebraciones',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000',
    description: 'Pasarela exclusiva con iluminación de alta potencia, DJ en vivo y coctelería personalizada.',
    date: 'Septiembre 2024',
    location: 'Rooftop Skylight'
  },
  {
    id: '5',
    title: 'Seminario Internacional de Finanzas',
    category: 'Conferencias',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1000',
    description: 'Evento híbrido presencial y remoto con traducción simultánea e infraestructura audiovisual.',
    date: 'Agosto 2024',
    location: 'Auditorio Central'
  },
  {
    id: '6',
    title: 'Fiesta de Aniversario Empresarial',
    category: 'Corporativo',
    imageUrl: '/images/evento_1.jpg',
    description: 'Celebración de 10 años corporativos con show de luces, banquete gastronómico y música en vivo.',
    date: 'Julio 2024',
    location: 'Club de Campo'
  }
];

/**
 * Información de contacto y horarios de atención.
 */
export const contactoInfoData = {
  telefono: '+56 9 9247 8731',
  email: 'info@evenprod.com',
  direccion: 'Av. Las Condes 1234, Oficina 502, Santiago',
  horarios: [
    { dias: 'Lunes - Viernes', horas: '9:00 - 20:00' },
    { dias: 'Sábados', horas: '10:00 - 14:00' },
    { dias: 'Domingos', horas: 'Cerrado' },
  ],
};