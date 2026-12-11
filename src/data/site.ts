export const SITE = {
  name: 'Signum & Co.',
  tagline: 'Datos, software a medida, automatización e inteligencia artificial.',
  description:
    'Firma tecnológica en Costa Rica especializada en ingeniería de datos, inteligencia comercial, desarrollo de software, automatización e IA aplicada.',
  domain: 'https://signumandco.com',
  locale: 'es_CR',
  lang: 'es',
  location: {
    city: 'San José',
    country: 'Costa Rica',
    countryCode: 'CR',
  },
  // Datos ficticios temporales de prueba (centralizados para reemplazo inmediato)
  contact: {
    email: 'hola@signumandco.com',
    phoneDisplay: '+506 2000-0000',
    phoneE164: '+50620000000',
    whatsappDigits: '50680000000',
    whatsappDisplay: '+506 8000-0000',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Metodología', href: '/metodologia/' },
  { label: 'Equipo', href: '/equipo/' },
  { label: 'Contacto', href: '/contacto/' },
] as const;

export const FOOTER_LINKS = {
  firma: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios/' },
    { label: 'Metodología', href: '/metodologia/' },
    { label: 'Equipo', href: '/equipo/' },
  ],
  contacto: [
    { label: 'Solicitar diagnóstico', href: '/contacto/' },
    { label: 'Privacidad', href: '/privacidad/' },
    { label: 'Términos', href: '/terminos/' },
  ],
} as const;

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${SITE.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
