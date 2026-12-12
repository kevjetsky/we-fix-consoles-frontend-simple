import type { Lang } from '@/lib/site-lang';

// Words for the home and services pages, in English and Spanish. The booking
// page has its own (lib/booking/i18n.js). Every FAQ answer is a fact of the
// business: prices and turnaround from lib/services.ts, the warranty and
// guarantee from the site, payment methods from Kpital OS records.
const en = {
  heroBadge: '100% Mobile — We Come to You',
  heroLine: 'At Your Door.',
  heroText:
    'Skip the repair shop — we drive to your home anywhere in Houston. We repair PlayStation 5, PlayStation 4, Xbox Series X/S, and Xbox One consoles on the spot, backed by a 40-day warranty and a no-fix, no-fee guarantee.',
  viewServices: 'View Services',
  bookOnline: 'Book Online',
  smsQuote: 'Get SMS Quote',
  rateUs: 'Rate us on Google',
  trustDoor: 'We Come to You',
  trustDoorText: 'Repairs at your doorstep — no shop visit, no shipping.',
  trustWarranty: '40-Day Warranty',
  trustWarrantyText: 'Peace of mind included.',
  trustNoFee: 'No Repair, No Fee',
  trustNoFeeText: "If we can't fix your console, you don't pay a single cent. It's our promise to you.",
  popular: 'Popular Repairs',
  viewAll: 'View all',
  popularHdmi: 'HDMI Port Replacement',
  popularHdmiText: 'Fix "No Signal" or Black Screen',
  popularLiquidMetal: 'Deep Clean + Liquid Metal',
  popularLiquidMetalText: 'PS5 — fix overheating and loud fan noise',
  popularClean: 'Full Deep Clean',
  popularCleanText: 'Complete internal teardown and cleaning',
  reviewsTitle: 'What customers say',
  reviewsSummary: (stars: number, count: number) => `${stars} stars from ${count} Google reviews`,
  reviewsThemes: 'Customers mention same-day service at home, friendly technicians and fair prices.',
  reviewsAll: 'Read all reviews on Google',
  areasTitle: 'Areas we serve',
  areasText: 'Most of Houston and these nearby cities:',
  areasCheck: 'Not sure? Type your address on the booking page and you will know right away.',
  areasButton: 'Check my address',
  faqTitle: 'Questions & answers',
  faq: [
    {
      q: 'How does it work?',
      a: 'Book online, pick a time, and a technician comes to your door. Most repairs are done right there, the same day.',
    },
    {
      q: 'How long does a repair take?',
      a: 'Most repairs are done the same day. Board-level work, like an advanced HDMI or BIOS repair, can take 1 to 2 days.',
    },
    {
      q: "What if you can't fix it?",
      a: "You don't pay. The diagnostic is free, and if we can't fix your console, there's no charge.",
    },
    {
      q: 'Is there a warranty?',
      a: 'Yes. Every repair has a 40-day warranty on parts and labor.',
    },
    {
      q: 'How can I pay?',
      a: 'Card, cash, Zelle, Apple Pay or Cash App.',
    },
    {
      q: 'Are the prices final?',
      a: 'Prices are plus tax. The diagnostic is free, and we tell you the price before any work begins.',
    },
    {
      q: 'Do you fix controllers?',
      a: 'Yes. We fix stick drift on PS5, PS4 and Xbox controllers with magnetic (TMR) sticks built to resist drift.',
    },
    {
      q: 'Can I change or cancel my visit?',
      a: 'Yes. Your confirmation email has buttons to change your time or cancel. You can also text us at (346) 667-4364.',
    },
  ],
  blogTitle: 'Level Up Your Console Knowledge',
  blogText: 'Check out our latest guides, repair tips, and gaming news on the We-Fix-Consoles blog.',
  blogButton: 'Visit our Blog',
  ctaTitle: 'PlayStation or Xbox not working?',
  ctaText:
    'Our experts come straight to your door and diagnose your console on the spot, from HDMI ports to crashing and overheating.',
  ctaBook: 'Book a Visit',
  ctaText2: 'Text Us for a Quote',
  footerText: 'Text (346) 667-4364',
  rights: 'All rights reserved.',
  // Services page
  servicesTitle: 'Repair Services',
  servicesIntro:
    'Upfront pricing, and we come to you — every repair is done at your door, anywhere in Houston. Diagnostics are always free; all other prices are plus tax.',
  servicesTapHint: 'Tap a repair to book it.',
  warrantyTitle: '40-Day Warranty',
  warrantyText:
    'All repairs come with a standard 40-day warranty on parts and labor. We use premium quality replacement parts for lasting results.',
  bookAppointment: 'Book Appointment',
  free: 'FREE',
  tax: '+tax',
};

type SiteCopy = typeof en;

const es: SiteCopy = {
  heroBadge: '100% a domicilio: vamos hasta usted',
  heroLine: 'En su puerta.',
  heroText:
    'Olvídese del taller: vamos a su casa en cualquier parte de Houston. Reparamos consolas PlayStation 5, PlayStation 4, Xbox Series X/S y Xbox One ahí mismo, con 40 días de garantía y la promesa de que si no se repara, no se cobra.',
  viewServices: 'Ver servicios',
  bookOnline: 'Reservar en línea',
  smsQuote: 'Cotizar por mensaje',
  rateUs: 'Califíquenos en Google',
  trustDoor: 'Vamos a usted',
  trustDoorText: 'Reparamos en su puerta: sin ir al taller y sin envíos.',
  trustWarranty: 'Garantía de 40 días',
  trustWarrantyText: 'Tranquilidad incluida.',
  trustNoFee: 'Sin reparación, no se cobra',
  trustNoFeeText: 'Si no podemos reparar su consola, no paga ni un centavo. Es nuestra promesa.',
  popular: 'Reparaciones populares',
  viewAll: 'Ver todo',
  popularHdmi: 'Cambio de puerto HDMI',
  popularHdmiText: 'Arregla "Sin señal" o la pantalla negra',
  popularLiquidMetal: 'Limpieza profunda + metal líquido',
  popularLiquidMetalText: 'PS5: acaba con el calor y el ruido del ventilador',
  popularClean: 'Limpieza profunda completa',
  popularCleanText: 'Se desarma por completo y se limpia por dentro',
  reviewsTitle: 'Lo que dicen nuestros clientes',
  reviewsSummary: (stars: number, count: number) => `${stars} estrellas en ${count} reseñas de Google`,
  reviewsThemes: 'Nuestros clientes destacan el servicio el mismo día en su casa, el trato amable y los precios justos.',
  reviewsAll: 'Ver todas las reseñas en Google',
  areasTitle: 'Zonas donde trabajamos',
  areasText: 'Casi todo Houston y estas ciudades cercanas:',
  areasCheck: '¿No está seguro? Escriba su dirección en la página de reservas y lo sabrá al instante.',
  areasButton: 'Revisar mi dirección',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Cómo funciona?',
      a: 'Reserve en línea, elija un horario y un técnico llega a su puerta. La mayoría de las reparaciones se hacen ahí mismo, el mismo día.',
    },
    {
      q: '¿Cuánto tarda una reparación?',
      a: 'La mayoría se hace el mismo día. Los trabajos en la placa, como un HDMI avanzado o un BIOS, pueden tardar de 1 a 2 días.',
    },
    {
      q: '¿Y si no la pueden reparar?',
      a: 'No paga. El diagnóstico es gratis y, si no podemos reparar su consola, no se cobra nada.',
    },
    {
      q: '¿Tiene garantía?',
      a: 'Sí. Cada reparación tiene 40 días de garantía en piezas y mano de obra.',
    },
    {
      q: '¿Cómo puedo pagar?',
      a: 'Tarjeta, efectivo, Zelle, Apple Pay o Cash App.',
    },
    {
      q: '¿Los precios son finales?',
      a: 'Los precios son más impuestos. El diagnóstico es gratis y le decimos el precio antes de empezar cualquier trabajo.',
    },
    {
      q: '¿Reparan controles?',
      a: 'Sí. Arreglamos el stick drift (el control que se mueve solo) en controles de PS5, PS4 y Xbox con joysticks magnéticos (TMR), hechos para no desviarse.',
    },
    {
      q: '¿Puedo cambiar o cancelar mi cita?',
      a: 'Sí. Su correo de confirmación trae botones para cambiar su horario o cancelar. También puede escribirnos al (346) 667-4364.',
    },
  ],
  blogTitle: 'Aprenda más sobre su consola',
  blogText: 'Lea nuestras guías, consejos de reparación y noticias en el blog de We-Fix-Consoles (en inglés).',
  blogButton: 'Visitar el blog',
  ctaTitle: '¿Su PlayStation o Xbox no funciona?',
  ctaText:
    'Nuestros técnicos van directo a su puerta y revisan su consola ahí mismo: desde puertos HDMI hasta fallas y sobrecalentamiento.',
  ctaBook: 'Reservar una visita',
  ctaText2: 'Cotizar por mensaje',
  footerText: 'Mensaje al (346) 667-4364',
  rights: 'Todos los derechos reservados.',
  servicesTitle: 'Servicios de reparación',
  servicesIntro:
    'Precios claros, y vamos a usted: cada reparación se hace en su puerta, en cualquier parte de Houston. El diagnóstico siempre es gratis; los demás precios son más impuestos.',
  servicesTapHint: 'Toque una reparación para reservarla.',
  warrantyTitle: 'Garantía de 40 días',
  warrantyText:
    'Todas las reparaciones tienen 40 días de garantía en piezas y mano de obra. Usamos repuestos de primera calidad para que la reparación dure.',
  bookAppointment: 'Reservar cita',
  free: 'GRATIS',
  tax: '+imp.',
};

export function siteCopy(lang: Lang): SiteCopy {
  return lang === 'es' ? es : en;
}
