import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import type { Lang } from '../i18n/ui';

// Content is read from the repository at build time; each admin save triggers a new build.
const reader = createReader(process.cwd(), keystaticConfig);

export type Localized = { es: string; en: string };

// Production is the build of the `main` branch on Cloudflare. Any other build
// (develop = test, feature branches, local) is a preview: it is not indexed and shows drafts.
export const branch = process.env.CF_PAGES_BRANCH ?? process.env.WORKERS_CI_BRANCH ?? '';
export const isProduction = branch === 'main';

export const getSettings = () => reader.singletons.ajustes.readOrThrow();
export const getHero = () => reader.singletons.portada.readOrThrow();
export const getAbout = () => reader.singletons.somos.readOrThrow();
export const getProjectsSection = () => reader.singletons.seccionProyectos.readOrThrow();
export const getHowWeWork = () => reader.singletons.comoTrabajamos.readOrThrow();
export const getServices = () => reader.singletons.servicios.readOrThrow();
export const getTeam = () => reader.singletons.equipo.readOrThrow();
export const getContact = () => reader.singletons.contacto.readOrThrow();

export async function getProjects() {
  const items = await reader.collections.proyectos.all();
  return items
    .map((i) => ({ slug: i.slug, ...i.entry }))
    .filter((p) => !isProduction || p.status === 'publicado')
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
export type Project = Awaited<ReturnType<typeof getProjects>>[number];

type Settings = Awaited<ReturnType<typeof getSettings>>;

/** Main call to action: WhatsApp when a number is set, email otherwise. */
export function contactHref(settings: Settings, lang: Lang) {
  const phone = (settings.whatsapp ?? '').replace(/\D/g, '');
  if (phone) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(settings.whatsappMessage[lang])}`;
  }
  const subject = lang === 'es' ? 'Quiero contarles mi proyecto' : 'About my project';
  return `mailto:${settings.email || 'contacto@brave.ar'}?subject=${encodeURIComponent(subject)}`;
}
