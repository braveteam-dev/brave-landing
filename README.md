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

## Desarrollo local

```bash
npm install
npm run dev
```
