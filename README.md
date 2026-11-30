# Brave — landing institucional

Sitio en Astro, bilingüe (español / inglés).

## Ambientes

| Ambiente | Rama | Uso |
|---|---|---|
| Producción | `main` | Sitio público |
| Test | `develop` | Revisión antes de publicar |
| Previews | `feature/*` | Una URL temporal por cambio |

Flujo: `feature/*` → PR a `develop` (test) → PR de `develop` a `main` (producción).
Solo la build de `main` es indexable por buscadores.

Hosting: Cloudflare Workers (assets estáticos), configurado en `wrangler.jsonc`.
- Producción: Worker `brave-landing`, rama `main`, deploy `npx wrangler deploy`.
- Test: Worker `brave-landing-test`, rama `develop`, deploy `npx wrangler deploy --env test`.

## Desarrollo local

```bash
npm install
npm run dev
```

### Configuración en Cloudflare (Workers Builds)

| Worker | Production branch | Deploy command | Previews |
|---|---|---|---|
| `brave-landing` | `main` | `npx wrangler deploy` | Activadas (una URL por rama) |
| `brave-landing-test` | `develop` | `npx wrangler deploy --env test` (build: `npm run build:test`) | Desactivadas |

"Retry build" recompila el mismo commit y rama; para publicar `main` hace falta un commit nuevo en `main` (vía PR desde `develop`).

## Administración de contenido (Keystatic)

- Panel: `/keystatic`. El modelo de contenido está en `keystatic.config.ts`; cada texto tiene versión en español e inglés.
- El contenido vive en `src/content/` (JSON) y las imágenes en `public/images/`.
- En local (`npm run dev`) el admin guarda directamente en los archivos.
- En los sitios publicados guarda a través de Keystatic Cloud: definir la variable de build
  `PUBLIC_KEYSTATIC_CLOUD_PROJECT` (formato `equipo/proyecto`) en ambos Workers.
- Cada guardado es un commit en GitHub, que dispara un nuevo build.
