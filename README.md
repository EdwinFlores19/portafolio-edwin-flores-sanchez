# Portafolio — Edwin Junior Flores Sanchez

Consultor Funcional SAP S/4HANA (FI/CO · MM · PS) y automatización con IA.
Sitio estático construido con **Astro 5 + Tailwind CSS**, desplegado en GitHub Pages.

## Arquitectura

- `src/data/` — **única fuente de verdad** del contenido (tipado con TypeScript).
  - `profile.ts` perfil, cifras clave, formación y referencias
  - `experience.ts` experiencia por cliente (alineada con el CV)
  - `projects.ts` proyectos destacados
  - `skills.ts` dominio técnico por área
  - `credentials.ts` bóveda de 70 credenciales e insignias digitales verificadas (SAP Learning, Anthropic Academy, Google Skills y PMI)
  - `humanSide.ts` voluntariado, danza y mentoría
  - `terminalCommands.ts` comandos de la consola EdwinOS v4.0.0
- `src/components/` secciones de la página (Hero, Command Palette `⌘K`, HUD Side Rail, Puente SAP-IA interactivo, Proyectos con planos SVG, Experiencia Mission Control, Radar + Skills, Credenciales, Formación, Contacto, Terminal…).
- `src/layouts/Layout.astro` SEO, Open Graph, JSON-LD (`hasCredential`) y Content-Security-Policy.

## Reglas de contenido

1. Toda cifra publicada debe poder respaldarse en el CV vigente.
2. **Solo publicar credenciales e insignias efectivamente obtenidas/verificadas** (70 activas con sus códigos y URLs públicas; cursos con examen de certificación pendiente se excluyen hasta aprobar el examen).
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
