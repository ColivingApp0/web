/**
 * Entry del bundle de servidor — SOLO build.
 *
 * `outputMode: "server"` exige un `ssr.entry`, y el prerender lo declara en
 * `app.routes.server.ts` (ADR-004). Este archivo no se despliega ni se ejecuta
 * en runtime: el cliente se publica como archivos estáticos en S3 + CloudFront,
 * así que el servidor Express que vivía aquí se eliminó.
 *
 * Lo que hacía y quién lo hace ahora:
 *  - Proxy `/api/*` (ADR-001, same-origin) → path behavior `/api/*` de CloudFront.
 *  - `express.static` sobre `dist/client/browser` → el origen S3.
 *  - Fallback de rutas de Angular → CloudFront Function (404 → /index.html).
 */
export { default } from './main.server';
