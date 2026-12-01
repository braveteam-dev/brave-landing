import { config, collection, singleton, fields } from '@keystatic/core';

// Every visible text has a Spanish and an English version, edited side by side.
const localizedText = (label: string, { multiline = false } = {}) =>
  fields.object(
    {
      es: fields.text({ label: 'Español', multiline }),
      en: fields.text({ label: 'English', multiline }),
    },
    { label, layout: [6, 6] },
  );

const cta = (label: string) =>
  fields.object(
    {
      label: localizedText('Texto del botón'),
      url: fields.url({ label: 'Enlace (Cal.com, formulario, etc.)' }),
    },
    { label },
  );

const itemCollection = (label: string, path: string, imageDir: string) =>
  collection({
    label,
    slugField: 'internalName',
    path: `src/content/${path}/*`,
    format: { data: 'json' },
    columns: ['internalName', 'order'],
    schema: {
      internalName: fields.slug({
        name: { label: 'Nombre interno', description: 'Solo para identificarlo en el admin' },
      }),
      order: fields.integer({ label: 'Orden', description: 'Menor número = aparece primero', defaultValue: 1 }),
      title: localizedText('Título'),
      summary: localizedText('Descripción', { multiline: true }),
      image: fields.image({
        label: 'Imagen',
        directory: `public/images/${imageDir}`,
        publicPath: `/images/${imageDir}/`,
      }),
    },
  });

// Deployed sites (test.brave.ar, brave.ar) save through Keystatic Cloud, which commits to GitHub.
// `astro dev` writes the content files directly (local mode). This file also runs in the browser,
// so it reads the mode through import.meta.env.
export default config({
  storage: import.meta.env.DEV ? { kind: 'local' } : { kind: 'cloud' },
  cloud: { project: 'brave/brave-landing' },
  ui: {
    brand: { name: 'Brave · Admin' },
    navigation: {
      'Páginas': ['inicio', 'nosotros', 'contacto'],
      'Listados': ['servicios', 'productos', 'proyectos'],
      'Configuración': ['ajustes'],
    },
  },
  singletons: {
    inicio: singleton({
      label: 'Inicio',
      path: 'src/content/pages/inicio',
      format: { data: 'json' },
      schema: {
        heroTitle: localizedText('Título principal'),
        heroSubtitle: localizedText('Subtítulo', { multiline: true }),
        servicesTitle: localizedText('Título de la sección Servicios'),
        productsTitle: localizedText('Título de la sección Productos'),
        projectsTitle: localizedText('Título de la sección Proyectos'),
      },
    }),
    nosotros: singleton({
      label: 'Nosotros',
      path: 'src/content/pages/nosotros',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título'),
        intro: localizedText('Introducción', { multiline: true }),
        mission: localizedText('Misión', { multiline: true }),
        vision: localizedText('Visión', { multiline: true }),
        values: fields.array(
          fields.object({
            title: localizedText('Valor'),
            text: localizedText('Descripción', { multiline: true }),
          }),
          { label: 'Valores', itemLabel: (props) => props.fields.title.fields.es.value || 'Valor' },
        ),
      },
    }),
    contacto: singleton({
      label: 'Contacto',
      path: 'src/content/pages/contacto',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título'),
        intro: localizedText('Texto', { multiline: true }),
        email: fields.text({ label: 'Email' }),
        phone: fields.text({ label: 'Teléfono' }),
        address: fields.text({ label: 'Dirección' }),
      },
    }),
    ajustes: singleton({
      label: 'Ajustes generales',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        siteName: fields.text({ label: 'Nombre del sitio', defaultValue: 'Brave' }),
        tagline: localizedText('Frase del pie de página'),
        ctaDemo: cta('Botón "Solicitá tu demo"'),
        ctaMeeting: cta('Botón "Agendá una reunión"'),
        linkedin: fields.url({ label: 'LinkedIn' }),
        instagram: fields.url({ label: 'Instagram' }),
      },
    }),
  },
  collections: {
    servicios: itemCollection('Servicios', 'servicios', 'servicios'),
    productos: itemCollection('Productos', 'productos', 'productos'),
    proyectos: itemCollection('Proyectos', 'proyectos', 'proyectos'),
  },
});
