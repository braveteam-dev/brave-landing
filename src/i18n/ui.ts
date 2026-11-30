export const languages = { es: 'ES', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

export type Section = 'servicios' | 'nosotros' | 'productos' | 'proyectos' | 'contacto';
export const sections: Section[] = ['servicios', 'productos', 'proyectos', 'nosotros', 'contacto'];

// URL slug of each section in each language.
export const slugs: Record<Section, Record<Lang, string>> = {
  servicios: { es: 'servicios', en: 'services' },
  productos: { es: 'productos', en: 'products' },
  proyectos: { es: 'proyectos', en: 'projects' },
  nosotros: { es: 'nosotros', en: 'about' },
  contacto: { es: 'contacto', en: 'contact' },
};

export const ui = {
  es: {
    'nav.servicios': 'Servicios',
    'nav.productos': 'Productos',
    'nav.proyectos': 'Proyectos',
    'nav.nosotros': 'Nosotros',
    'nav.contacto': 'Contacto',
    'home.seeAll': 'Ver todos',
    'about.mission': 'Misión',
    'about.vision': 'Visión',
    'about.values': 'Valores',
    'contact.email': 'Email',
    'contact.phone': 'Teléfono',
    'contact.address': 'Dirección',
    'footer.rights': 'Todos los derechos reservados.',
    'a11y.menu': 'Menú',
    'a11y.lang': 'Idioma',
  },
  en: {
    'nav.servicios': 'Services',
    'nav.productos': 'Products',
    'nav.proyectos': 'Projects',
    'nav.nosotros': 'About',
    'nav.contacto': 'Contact',
    'home.seeAll': 'See all',
    'about.mission': 'Mission',
    'about.vision': 'Vision',
    'about.values': 'Values',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.address': 'Address',
    'footer.rights': 'All rights reserved.',
    'a11y.menu': 'Menu',
    'a11y.lang': 'Language',
  },
} as const;

export type UiKey = keyof (typeof ui)['es'];
export const t = (lang: Lang, key: UiKey) => ui[lang][key];

export const homePath = (lang: Lang) => `/${lang}/`;
export const sectionPath = (lang: Lang, section: Section) => `/${lang}/${slugs[section][lang]}/`;
export const sectionFromSlug = (lang: Lang, slug: string) =>
  sections.find((s) => slugs[s][lang] === slug);
