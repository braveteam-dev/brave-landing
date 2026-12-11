export const languages = { es: 'ES', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

// The landing is a single page: each section is an anchor with a localized id.
export type Section = 'proyectos' | 'servicios' | 'nosotros' | 'contacto';
export const sections: Section[] = ['proyectos', 'servicios', 'nosotros', 'contacto'];

export const anchors: Record<Section, Record<Lang, string>> = {
  proyectos: { es: 'proyectos', en: 'projects' },
  servicios: { es: 'servicios', en: 'services' },
  nosotros: { es: 'nosotros', en: 'about' },
  contacto: { es: 'contacto', en: 'contact' },
};

// Case pages live under /es/proyectos/<slug>/ and /en/projects/<slug>/.
export const projectsSlug: Record<Lang, string> = { es: 'proyectos', en: 'projects' };

export const ui = {
  es: {
    'nav.proyectos': 'Proyectos',
    'nav.servicios': 'Servicios',
    'nav.nosotros': 'Nosotros',
    'nav.contacto': 'Contacto',
    'nav.nosotros.long': 'Quién está detrás',
    'label.inicio': '1 · Inicio',
    'label.proyectos': '2 · Proyectos',
    'label.como': '3 · Cómo trabajamos',
    'label.servicios': '4 · Servicios',
    'label.nosotros': '5 · Quién está detrás',
    'label.contacto': '6 · Contacto',
    'hero.word.1': 'Hiperpersonalizamos',
    'hero.word.2': 'Escuchamos',
    'hero.word.3': 'Simplificamos',
    'hero.word.4': 'Productos',
    'hero.word.5': 'Ideas',
    'hero.word.6': 'Personas',
    'hero.scroll': 'Scroll',
    'project.see': 'Ver el caso',
    'project.indicator': 'Proyecto',
    'case.back': 'Volver a proyectos',
    'case.details': 'Datos del proyecto',
    'case.client': 'Cliente',
    'case.year': 'Año',
    'case.industry': 'Industria',
    'case.start': 'Desde dónde se partió',
    'case.services': 'Servicios',
    'case.team': 'Equipo',
    'case.link': 'Ver el sitio',
    'case.draft': 'Borrador · solo visible en test',
    'footer.rights': 'Todos los derechos reservados.',
    'a11y.menu': 'Menú',
    'a11y.openMenu': 'Abrir menú',
    'a11y.closeMenu': 'Cerrar menú',
    'a11y.lang': 'Idioma',
    'a11y.home': 'BRAVE, ir al inicio',
    'a11y.skip': 'Saltar al contenido',
    'env.test': 'Ambiente de test',
  },
  en: {
    'nav.proyectos': 'Projects',
    'nav.servicios': 'Services',
    'nav.nosotros': 'About',
    'nav.contacto': 'Contact',
    'nav.nosotros.long': "Who's behind it",
    'label.inicio': '1 · Home',
    'label.proyectos': '2 · Projects',
    'label.como': '3 · How we work',
    'label.servicios': '4 · Services',
    'label.nosotros': "5 · Who's behind it",
    'label.contacto': '6 · Contact',
    'hero.word.1': 'Hyperpersonalize',
    'hero.word.2': 'Listen',
    'hero.word.3': 'Simplify',
    'hero.word.4': 'Products',
    'hero.word.5': 'Ideas',
    'hero.word.6': 'People',
    'hero.scroll': 'Scroll',
    'project.see': 'See the case',
    'project.indicator': 'Project',
    'case.back': 'Back to projects',
    'case.details': 'Project details',
    'case.client': 'Client',
    'case.year': 'Year',
    'case.industry': 'Industry',
    'case.start': 'Starting point',
    'case.services': 'Services',
    'case.team': 'Team',
    'case.link': 'Visit the site',
    'case.draft': 'Draft · only visible on test',
    'footer.rights': 'All rights reserved.',
    'a11y.menu': 'Menu',
    'a11y.openMenu': 'Open menu',
    'a11y.closeMenu': 'Close menu',
    'a11y.lang': 'Language',
    'a11y.home': 'BRAVE, go to home',
    'a11y.skip': 'Skip to content',
    'env.test': 'Test environment',
  },
} as const;

export type UiKey = keyof (typeof ui)['es'];
export const t = (lang: Lang, key: UiKey) => ui[lang][key];

export const homePath = (lang: Lang) => `/${lang}/`;
export const sectionHref = (lang: Lang, section: Section, onHome = true) =>
  `${onHome ? '' : homePath(lang)}#${anchors[section][lang]}`;
export const projectPath = (lang: Lang, slug: string) => `/${lang}/${projectsSlug[lang]}/${slug}/`;
