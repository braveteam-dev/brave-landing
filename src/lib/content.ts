import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

// Content is read from the repository at build time; each admin save triggers a new build.
const reader = createReader(process.cwd(), keystaticConfig);

export type Localized = { es: string; en: string };

export async function getSettings() {
  return reader.singletons.ajustes.readOrThrow();
}
export async function getHome() {
  return reader.singletons.inicio.readOrThrow();
}
export async function getAbout() {
  return reader.singletons.nosotros.readOrThrow();
}
export async function getContact() {
  return reader.singletons.contacto.readOrThrow();
}
export async function getItems(collection: 'servicios' | 'productos' | 'proyectos') {
  const items = await reader.collections[collection].all();
  return items.map((i) => ({ slug: i.slug, ...i.entry })).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
