# Fase 3 — Registro de validación

**Rama:** `feat/public-archive-pages`  
**Alcance:** estructura pública editorial y navegación del archivo.

## Rutas implementadas

| Ruta | Contenido | Estado de implementación |
|---|---|---|
| `/` | Portada Duality Archive | Implementada |
| `/personajes` | Índice Rem/Ram | Implementada |
| `/personajes/rem` | Ficha introductoria de Rem | Implementada |
| `/personajes/ram` | Ficha introductoria de Ram | Implementada |
| `/cronologia` | Estructura editorial de cronología | Implementada |
| `/galeria` | Colecciones y política de créditos | Implementada |
| `/noticias` | Estado de novedades y criterios editoriales | Implementada |
| `/comunidad` | Presentación del futuro portal | Implementada |
| `/faq` | Preguntas frecuentes | Implementada |

## Comprobaciones

- [x] Plantilla editorial Astro compartida.
- [x] Navegación actualizada para apuntar a rutas existentes.
- [x] Enlaces antiguos a rutas no implementadas retirados de la portada.
- [x] Estados vacíos explícitos; no se inventan noticias ni recursos de galería.
- [x] Página de comunidad aclara que no hay autenticación ni publicaciones activas.
- [x] Estilos responsive para contenido editorial y tarjetas.
- [ ] Ejecutar `npm run check` en CI.
- [ ] Ejecutar `npm run build` en CI.
- [ ] Revisar todas las rutas generadas y enlaces internos.
- [ ] Revisar teclado, lector de pantalla, zoom y tamaños de viewport.
- [ ] Ampliar el contenido canónico con referencias editoriales verificables.

## Límites

La Fase 3 implementa páginas públicas estáticas. No incluye base de datos, panel de administración, sistema de noticias dinámico, subida de imágenes, autenticación ni portal comunitario funcional. Esas capacidades pertenecen a fases posteriores.

No se ha desplegado el Worker, creado recursos Cloudflare ni modificado DNS.
