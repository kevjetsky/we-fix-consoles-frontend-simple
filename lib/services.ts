import type { LucideIcon } from 'lucide-react';
import {
  Stethoscope,
  Cable,
  Cpu,
  EthernetPort,
  Usb,
  Microchip,
  PlugZap,
  Power,
  Disc3,
  Fan,
  Sparkles,
  Droplets,
  Package,
  PackagePlus,
  Joystick,
  Plug,
  Network,
  Gamepad2,
} from 'lucide-react';

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  titleEs: string;
  descriptionEs: string;
  /** Price in USD before tax. 0 means free. */
  price: number;
  turnaround: string;
  highlight?: boolean;
};

export type ServiceCategory = {
  id: string;
  title: string;
  titleEs: string;
  intro?: string;
  introEs?: string;
  services: Service[];
};

// Single source of truth for the price list: the services page, the home page
// and the structured data in app/layout.tsx all read from here.
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    titleEs: 'Diagnóstico',
    services: [
      {
        id: 'diagnostic',
        icon: Stethoscope,
        title: 'Free Diagnostic',
        description: 'We find the problem before any work begins',
        titleEs: 'Diagnóstico gratis',
        descriptionEs: 'Encontramos la falla antes de empezar cualquier trabajo',
        price: 0,
        turnaround: 'Same Day',
      },
    ],
  },
  {
    id: 'port-repairs',
    title: 'Port Repairs',
    titleEs: 'Reparación de puertos',
    services: [
      {
        id: 'hdmi-port',
        icon: Cable,
        title: 'HDMI Port Repair',
        description: 'Fixes "No Signal," a black screen, or a loose port',
        titleEs: 'Reparación de puerto HDMI',
        descriptionEs: 'Arregla "Sin señal", la pantalla negra o un puerto flojo',
        price: 99.99,
        turnaround: 'Same Day',
      },
      {
        id: 'hdmi-port-advanced',
        icon: Cpu,
        title: 'HDMI Port Repair (Advanced)',
        description: 'For damaged traces or pads under the port',
        titleEs: 'Reparación de puerto HDMI (avanzada)',
        descriptionEs: 'Para pistas o pads dañados debajo del puerto',
        price: 129.99,
        turnaround: '1-2 Days',
        highlight: true,
      },
      {
        id: 'ethernet-port',
        icon: EthernetPort,
        title: 'Ethernet Port Repair',
        description: 'Restores a dead or loose wired connection',
        titleEs: 'Reparación de puerto Ethernet',
        descriptionEs: 'Recupera una conexión por cable muerta o floja',
        price: 99.99,
        turnaround: 'Same Day',
      },
      {
        id: 'usb-port',
        icon: Usb,
        title: 'USB Port Repair',
        description: "Fixes ports that won't charge or connect",
        titleEs: 'Reparación de puerto USB',
        descriptionEs: 'Para puertos que no cargan o no conectan',
        price: 99.99,
        turnaround: 'Same Day',
      },
    ],
  },
  {
    id: 'board-power',
    title: 'Board & Power Repairs',
    titleEs: 'Placa y encendido',
    services: [
      {
        id: 'bios',
        icon: Microchip,
        title: 'BIOS Repair',
        description: 'For consoles that beep 3 times and shut off',
        titleEs: 'Reparación de BIOS',
        descriptionEs: 'Para consolas que pitan 3 veces y se apagan',
        price: 149.99,
        turnaround: '1-2 Days',
        highlight: true,
      },
      {
        id: 'fan-connector',
        icon: PlugZap,
        title: 'Fan Connector Repair',
        description: 'Rebuilds a broken or burnt fan connector on the board',
        titleEs: 'Reparación del conector del ventilador',
        descriptionEs: 'Reconstruimos en la placa un conector roto o quemado',
        price: 99.99,
        turnaround: 'Same Day',
      },
      {
        id: 'power-supply',
        icon: Power,
        title: 'Power Supply Replacement',
        description: "New power supply for consoles that won't turn on",
        titleEs: 'Cambio de fuente de poder',
        descriptionEs: 'Fuente nueva para consolas que no prenden',
        price: 139.99,
        turnaround: 'Same Day',
      },
      {
        id: 'disc-drive',
        icon: Disc3,
        title: 'Disc Drive Replacement',
        description: "For drives that won't read, load, or eject discs",
        titleEs: 'Cambio de lector de discos',
        descriptionEs: 'Para lectores que no leen, no cargan o no expulsan discos',
        price: 129.99,
        turnaround: 'Same Day',
      },
      {
        id: 'fan',
        icon: Fan,
        title: 'Fan Replacement',
        description: 'New cooling fan for a noisy or dead fan',
        titleEs: 'Cambio de ventilador',
        descriptionEs: 'Ventilador nuevo para uno ruidoso o que no funciona',
        price: 79.99,
        turnaround: 'Same Day',
      },
    ],
  },
  {
    id: 'cleaning-thermal',
    title: 'Cleaning & Thermal',
    titleEs: 'Limpieza y temperatura',
    services: [
      {
        id: 'deep-clean',
        icon: Sparkles,
        title: 'Full Deep Clean',
        description: 'Complete teardown and internal cleaning',
        titleEs: 'Limpieza profunda completa',
        descriptionEs: 'Se desarma por completo y se limpia por dentro',
        price: 79.99,
        turnaround: 'Same Day',
      },
      {
        id: 'deep-clean-liquid-metal',
        icon: Droplets,
        title: 'Full Deep Clean + Liquid Metal',
        description: 'PS5 — full teardown and cleaning plus fresh liquid metal',
        titleEs: 'Limpieza profunda completa + metal líquido',
        descriptionEs: 'PS5: se desarma, se limpia y lleva metal líquido nuevo',
        price: 99.99,
        turnaround: 'Same Day',
        highlight: true,
      },
    ],
  },
  {
    id: 'bundles',
    title: 'Bundles',
    titleEs: 'Paquetes',
    intro: 'Repairs that often go together on the PS5, priced as a package and done in one visit.',
    introEs: 'Reparaciones que suelen ir juntas en el PS5, con precio de paquete y en una sola visita.',
    services: [
      {
        id: 'hdmi-liquid-metal',
        icon: Package,
        title: 'HDMI Port Repair + Liquid Metal',
        description: 'PS5 — new HDMI port and fresh liquid metal',
        titleEs: 'Puerto HDMI + metal líquido',
        descriptionEs: 'PS5: puerto HDMI nuevo y metal líquido nuevo',
        price: 129.99,
        turnaround: 'Same Day',
        highlight: true,
      },
      {
        id: 'hdmi-deep-clean-liquid-metal',
        icon: PackagePlus,
        title: 'HDMI + Full Deep Clean + Liquid Metal',
        description: 'PS5 — new HDMI port, full teardown and cleaning, and fresh liquid metal',
        titleEs: 'HDMI + limpieza profunda + metal líquido',
        descriptionEs: 'PS5: puerto HDMI nuevo, limpieza completa y metal líquido nuevo',
        price: 179.99,
        turnaround: 'Same Day',
        highlight: true,
      },
    ],
  },
  {
    id: 'controller',
    title: 'Controller Repairs',
    titleEs: 'Reparación de controles',
    services: [
      {
        id: 'stick-drift',
        icon: Joystick,
        title: 'Stick Drift Repair',
        description: 'TMR magnetic sticks installed, built to resist drift',
        titleEs: 'Reparación de stick drift',
        descriptionEs: 'Si el control se mueve solo: joysticks magnéticos TMR, hechos para no desviarse',
        price: 45,
        turnaround: 'Same Day',
        highlight: true,
      },
    ],
  },
  {
    id: 'parts',
    title: 'Parts & Accessories',
    titleEs: 'Piezas y accesorios',
    services: [
      {
        id: 'hdmi-cable',
        icon: Plug,
        title: 'HDMI Cable',
        description: 'High-speed 4K HDMI cable',
        titleEs: 'Cable HDMI',
        descriptionEs: 'Cable HDMI 4K de alta velocidad',
        price: 10,
        turnaround: 'In Stock',
      },
      {
        id: 'lan-cable',
        icon: Network,
        title: 'LAN Cable',
        description: 'Ethernet cable for a stable wired connection',
        titleEs: 'Cable de red (LAN)',
        descriptionEs: 'Cable Ethernet para una conexión estable',
        price: 10,
        turnaround: 'In Stock',
      },
      {
        id: 'stick-caps',
        icon: Gamepad2,
        title: 'Controller Stick Caps',
        description: 'Fresh replacement thumbstick caps',
        titleEs: 'Gomas para joysticks',
        descriptionEs: 'Gomas de repuesto para los joysticks',
        price: 10,
        turnaround: 'In Stock',
      },
    ],
  },
];

export const allServices: Service[] = serviceCategories.flatMap((category) => category.services);

export function getService(id: string): Service {
  const service = allServices.find((s) => s.id === id);
  if (!service) throw new Error(`Unknown service id: ${id}`);
  return service;
}

/** "$99.99", or "$45" for whole-dollar prices. */
export function formatPrice(price: number): string {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}

const TURNAROUND_ES: Record<string, string> = { 'Same Day': 'Mismo día', '1-2 Days': '1-2 días', 'In Stock': 'Disponible' };

/** A service's words in the visitor's language. */
export function localService(service: Service, lang: 'en' | 'es') {
  if (lang !== 'es') return { title: service.title, description: service.description, turnaround: service.turnaround };
  return { title: service.titleEs, description: service.descriptionEs, turnaround: TURNAROUND_ES[service.turnaround] ?? service.turnaround };
}

/** A category's title and intro in the visitor's language. */
export function localCategory(category: ServiceCategory, lang: 'en' | 'es') {
  return lang === 'es' ? { title: category.titleEs, intro: category.introEs } : { title: category.title, intro: category.intro };
}

// Which booking-page option each repair opens (components/booking/BookingFlow
// SERVICES). Repairs without their own option open "Something else" with the
// repair's name typed in for the customer. Parts are bought during a visit,
// so they have no booking link.
const BOOKING_OPTION: Record<string, string> = {
  diagnostic: 'other',
  'hdmi-port': 'hdmi',
  'hdmi-port-advanced': 'hdmi',
  'ethernet-port': 'other',
  'usb-port': 'other',
  bios: 'other',
  'fan-connector': 'fan_connector',
  'power-supply': 'other',
  'disc-drive': 'other',
  fan: 'other',
  'deep-clean': 'deep_clean',
  'deep-clean-liquid-metal': 'deep_clean_liquid_metal',
  'hdmi-liquid-metal': 'hdmi_liquid_metal',
  'hdmi-deep-clean-liquid-metal': 'hdmi_deep_clean_liquid_metal',
  'stick-drift': 'stick_drift',
};

/** "/book?service=hdmi", or null for parts. */
export function bookingHref(service: Service, lang: 'en' | 'es'): string | null {
  const option = BOOKING_OPTION[service.id];
  if (!option) return null;
  const params = new URLSearchParams({ service: option });
  if (option === 'other' && service.id !== 'diagnostic') params.set('issue', localService(service, lang).title);
  return `/book?${params}`;
}
