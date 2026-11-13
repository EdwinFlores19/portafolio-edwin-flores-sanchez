# Portafolio — Edwin Junior Flores Sanchez

Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) y automatización con IA.
Sitio estático construido con **Astro 5 + Tailwind CSS**, desplegado en GitHub Pages.

## Arquitectura

- `src/data/` — **única fuente de verdad** del contenido (tipado con TypeScript).
  - `profile.ts` perfil, cifras clave, formación y referencias
  - `experience.ts` experiencia por cliente (alineada con el CV)
  - `projects.ts` proyectos destacados
  - `skills.ts` dominio técnico por área
  - `humanSide.ts` voluntariado, danza y mentoría
  - `terminalCommands.ts` comandos de la consola EdwinOS
- `src/components/` secciones de la página (Hero, Proyectos, Experiencia, Skills, Formación, Contacto, Terminal…).
- `src/layouts/Layout.astro` SEO, Open Graph, JSON-LD y Content-Security-Policy.

## Reglas de contenido

1. Toda cifra publicada debe poder respaldarse en el CV vigente.
2. **No publicar certificaciones hasta que estén obtenidas** (hoy están en progreso). Al obtenerlas, crear una sección dedicada con enlace de verificación oficial.
3. Las referencias se muestran sin teléfono; los datos se entregan bajo solicitud.

## Desarrollo

```bash
npm ci
npm run dev       # servidor local
npm run build     # compilación de producción en ./dist
npm run preview   # previsualizar el build
```

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml` (build con Astro y publicación en GitHub Pages).

## Seguridad

- CSP restrictiva por `<meta>` (sin scripts de terceros; solo Google Fonts).
- Enlaces externos con `rel="noopener noreferrer"`.
- Sin secretos ni endpoints en el cliente; el formulario de contacto abre correo/WhatsApp.
- Nota: GitHub Pages no permite cabeceras HTTP personalizadas; si se migra a Netlify/Cloudflare, añadir `X-Content-Type-Options`, `Permissions-Policy` y `frame-ancestors`.
