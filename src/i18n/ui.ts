export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  es: {
    'site.title': 'Brave',
    'home.heading': 'Sitio en construcción',
    'home.text': 'Muy pronto vas a conocer Brave.',
  },
  en: {
    'site.title': 'Brave',
    'home.heading': 'Site under construction',
    'home.text': 'Brave is coming soon.',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['es']) {
  return ui[lang][key];
}
