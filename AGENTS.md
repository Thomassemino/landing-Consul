# AGENTS.md — Reglas de SEO, GEO y Visibilidad IA (Mas Consultorios)

## 1. Archivos raíz obligatorios
- Mantener `/public/robots.txt` permitiendo crawlers de búsqueda e IA (`Googlebot`, `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) y declarando `Sitemap: https://masconsultorios.com/sitemap.xml`.
- Mantener `/sitemap.xml` generado dinámicamente en `src/server.ts` (`buildSitemapXml()` en `src/lib/seo.ts`) con `<lastmod>` real y solo URLs canónicas `200` (agregar/quitar rutas en `SITE_ROUTES` cada vez que cambie el router).
- Mantener la canonicalización en un único salto (`301` de `www.masconsultorios.com` → `https://masconsultorios.com`) y redirecciones `301` directas en `src/server.ts`.
- Mantener `/public/llms.txt` en Markdown actualizado con el resumen del sitio y los links a cada especialidad activa o próxima.
- Mantener `AGENTS.md` excluido del build de producción en `.dockerignore`.

## 2. Reglas al crear o editar cualquier página
- Usar SSR de TanStack Start para todo contenido indexable; no depender de CSR para texto principal.
- Definir siempre `<title>` único (50–60 caracteres), `meta description` clara (140–155 caracteres), `<link rel="canonical">` y etiquetas Open Graph / Twitter usando `buildPageHead()` en `src/lib/seo.ts`.
- Usar un único `<h1>` por página y jerarquía estricta `<h1>` > `<h2>` > `<h3>`.
- Escribir HTML semántico (`<main>`, `<article>`, `<section>`, `<nav>`, `<address>`, `<button>` reales) y `alt` descriptivo en todas las imágenes.
- Reservar siempre `width` y `height` en imágenes y contenedores dinámicos para mantener CLS cercano a 0.
- Si se renombra o elimina una ruta pública, agregar una redirección `301` directa (sin cadenas) en `src/server.ts`.

## 3. Reglas de contenido GEO (IA)
- Redactar secciones informativas en formato "respuesta directa primero" (1–2 frases claras bajo cada `<h2>` o pregunta frecuente).
- Priorizar listas cortas, datos concretos y un bloque de Preguntas Frecuentes (`FAQPage`) alineado 1:1 entre el DOM visible y el JSON-LD (`HOME_FAQS_PLAIN`).
- Incluir fecha visible de última actualización (`<time dateTime={LAST_UPDATED_ISO}>`) en páginas de especialidades/contenido.

## 4. Datos estructurados (JSON-LD) y SEO Local (NAP)
- Inyectar JSON-LD válido en `<head>` vía `buildHomeGraph()` / `buildSpecialtyGraph()` conectando entidades con `@id`: `MedicalClinic` + `LocalBusiness` (`#organization`) → `WebSite` (`#website`) → `WebPage` / `MedicalWebPage` → `Service` / `FAQPage` / `BreadcrumbList`.
- Mantener el NAP (`brandName`, `address`, `phoneDisplay`, `phoneE164`, `email`, `mapsShareUrl`) centralizado en `src/lib/contact.ts` e idéntico al footer, `#ubicacion`, `public/llms.txt` y Google Business Profile.
- Nunca inventar coordenadas `geo` ni URLs `sameAs`; completar `CONTACT.geo` y `CONTACT.sameAs` en `src/lib/contact.ts` únicamente con valores verificados del perfil oficial de Google Business Profile y redes sociales.

## 5. Regla del repositorio
- Nunca ejecutar `npm run build` ni `vite build` después de hacer cambios; verificar tipos con `npx tsc --noEmit`.
