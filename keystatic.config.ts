import { config, collection, singleton, fields } from '@keystatic/core';

// Every visible text has a Spanish and an English version, edited side by side.
// Both are mandatory: the admin does not let you save with one language empty.
const localizedText = (
  label: string,
  {
    multiline = false,
    required = true,
    description,
  }: { multiline?: boolean; required?: boolean; description?: string } = {},
) =>
  fields.object(
    {
      es: fields.text({ label: 'Español', multiline, validation: { isRequired: required } }),
      en: fields.text({ label: 'English', multiline, validation: { isRequired: required } }),
    },
    { label, description, layout: [6, 6] },
  );

// An image always travels with its alternative text, in both languages.
const imageWithAlt = (label: string, directory: string) =>
  fields.object(
    {
      src: fields.image({
        label,
        directory: `public/images/${directory}`,
        publicPath: `/images/${directory}/`,
      }),
      alt: localizedText('Texto alternativo', {
        description: 'Describí qué se ve en la imagen, para quien no la puede ver.',
      }),
    },
    { label },
  );

// Deployed sites (test.brave.ar, brave.ar) save through Keystatic Cloud, which commits to GitHub.
// `astro dev` writes the content files directly (local mode). This file also runs in the browser,
// so it reads the mode through import.meta.env.
export default config({
  storage: import.meta.env.DEV ? { kind: 'local' } : { kind: 'cloud' },
  cloud: { project: 'brave/brave-landing' },
  ui: {
    brand: { name: 'Brave · Admin' },
    navigation: {
      'Secciones de la landing': [
        'portada',
        'seccionProyectos',
        'comoTrabajamos',
        'servicios',
        'equipo',
        'contacto',
      ],
      Proyectos: ['proyectos'],
      'Configuración': ['ajustes'],
    },
  },
  singletons: {
    portada: singleton({
      label: '1 · Inicio',
      path: 'src/content/pages/portada',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título', { description: 'Ej.: "Somos BRAVE."' }),
        lead: localizedText('Propuesta de valor', { multiline: true }),
        leadStrong: localizedText('Final destacado de la propuesta', {
          description: 'Va en negrita, a continuación de la propuesta.',
        }),
        text: localizedText('Bajada', { multiline: true }),
        tagline: localizedText('Frase fija debajo de la animación'),
      },
    }),
    seccionProyectos: singleton({
      label: '2 · Proyectos (textos)',
      path: 'src/content/pages/proyectos',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título de la sección'),
        relatedTitle: localizedText('Título de "otros casos" en la página de cada caso'),
        caseCta: localizedText('Frase final de cada caso', {
          description: 'Ej.: "¿Tenés un desafío parecido?"',
        }),
      },
    }),
    comoTrabajamos: singleton({
      label: '3 · Cómo trabajamos',
      path: 'src/content/pages/como-trabajamos',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título'),
        text: localizedText('Texto', { multiline: true }),
        steps: fields.array(
          fields.object({
            title: localizedText('Paso'),
            text: localizedText('Descripción', { multiline: true }),
          }),
          { label: 'Pasos', itemLabel: (props) => props.fields.title.fields.es.value || 'Paso' },
        ),
      },
    }),
    servicios: singleton({
      label: '4 · Servicios',
      path: 'src/content/pages/servicios',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título'),
        cards: fields.array(
          fields.object({
            title: localizedText('Título de la tarjeta'),
            text: localizedText('Texto', { multiline: true }),
            cta: localizedText('Texto del botón'),
          }),
          { label: 'Tarjetas', itemLabel: (props) => props.fields.title.fields.es.value || 'Tarjeta' },
        ),
      },
    }),
    equipo: singleton({
      label: '5 · Quién está detrás',
      path: 'src/content/pages/equipo',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título'),
        name: fields.text({ label: 'Nombre', validation: { isRequired: true } }),
        role: localizedText('Rol'),
        bio: localizedText('Texto', { multiline: true }),
        photo: imageWithAlt('Foto', 'equipo'),
        talkLabel: localizedText('Texto del botón para escribir'),
      },
    }),
    contacto: singleton({
      label: '6 · Contacto',
      path: 'src/content/pages/contacto',
      format: { data: 'json' },
      schema: {
        title: localizedText('Título'),
        text: localizedText('Texto', { multiline: true }),
      },
    }),
    ajustes: singleton({
      label: 'Ajustes generales',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        siteName: fields.text({ label: 'Nombre del sitio', defaultValue: 'BRAVE' }),
        ctaLabel: localizedText('Botón principal', { description: 'Ej.: "Agendá una charla"' }),
        whatsapp: fields.text({
          label: 'WhatsApp',
          description:
            'Número con código de país, sin + ni espacios (ej.: 5491122334455). Si está vacío, el botón abre el email.',
        }),
        whatsappMessage: localizedText('Mensaje inicial de WhatsApp'),
        email: fields.text({ label: 'Email de contacto' }),
        instagram: fields.url({ label: 'Instagram' }),
        linkedin: fields.url({ label: 'LinkedIn' }),
        legal: localizedText('Datos legales del pie', { required: false }),
        clarityId: fields.text({
          label: 'Microsoft Clarity · ID del proyecto',
          description: 'Opcional. Si lo completás, se activan las métricas de Clarity en el sitio.',
        }),
      },
    }),
  },
  collections: {
    proyectos: collection({
      label: 'Proyectos',
      slugField: 'name',
      path: 'src/content/proyectos/*',
      format: { data: 'json' },
      columns: ['name', 'status', 'order'],
      schema: {
        name: fields.slug({
          name: { label: 'Nombre del proyecto' },
          slug: { label: 'Dirección (URL)', description: 'Se arma sola a partir del nombre.' },
        }),
        status: fields.select({
          label: 'Estado',
          description: 'Los borradores se ven solo en el ambiente de test.',
          options: [
            { label: 'Borrador', value: 'borrador' },
            { label: 'Publicado', value: 'publicado' },
          ],
          defaultValue: 'borrador',
        }),
        order: fields.integer({
          label: 'Orden',
          description: 'Menor número = aparece primero',
          defaultValue: 1,
        }),
        summary: localizedText('Una línea que resume el proyecto'),
        cover: imageWithAlt('Imagen de portada', 'proyectos'),
        details: fields.object(
          {
            client: fields.text({ label: 'Cliente' }),
            year: fields.text({ label: 'Año' }),
            industry: localizedText('Industria', { required: false }),
            startingPoint: localizedText('Desde dónde se partió', { required: false }),
            services: localizedText('Servicios', { required: false }),
            team: localizedText('Equipo', { required: false }),
            link: fields.url({ label: 'Link al sitio o la app' }),
          },
          { label: 'Datos del proyecto' },
        ),
        problemTitle: localizedText('El problema · título'),
        problemText: localizedText('El problema · texto', { multiline: true }),
        problemImage: imageWithAlt('El problema · imagen', 'proyectos'),
        decisionsTitle: localizedText('Las decisiones · título'),
        decisionsText: localizedText('Las decisiones · texto', { multiline: true }),
        decisionsImages: fields.array(imageWithAlt('Imagen', 'proyectos'), {
          label: 'Las decisiones · imágenes',
          itemLabel: (props) => props.fields.alt.fields.es.value || 'Imagen',
        }),
        resultsTitle: localizedText('Los resultados · título'),
        resultsText: localizedText('Los resultados · texto', { multiline: true }),
      },
    }),
  },
});
