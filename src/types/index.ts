export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface EventItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  date?: string;
  location?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface ContactFormData {
  nombre: string;
  email: string;
  telefono: string;
  tipoEvento: string;
  mensaje: string;
}

export type EventCategory = 'Todos' | 'Bodas' | 'Corporativo' | 'Conferencias' | 'Celebraciones' | 'Galas';
