# Plan de implementación — 14 fases

Este plan conserva la planificación maestra de Rem Ram FanMade — Duality Archive. Cada fase debe terminar con evidencias, pruebas ejecutadas y pendientes explícitos. No se marca una fase como completada solo porque exista una interfaz.

| Fase | Alcance | Criterio de salida |
|---|---|---|
| 1. Arquitectura y preparación | Estructura, stack, documentación, compatibilidad y convenciones | Proyecto inicial reproducible y decisiones técnicas documentadas |
| 2. Sistema visual | Tokens, tipografía, componentes, navegación y responsive | Sistema visual compartido implementado, compilado y con validación documentada |
| 3. Web pública | Ocho páginas editoriales | Rutas completas, navegación y contenido fundamentado |
| 4. Multimedia | Vídeo ambiental, fallback, controles y optimización | Recursos autorizados y respeto por reduced-motion |
| 5. D1 y migraciones | Esquema relacional, índices, claves y migraciones | Migraciones aplicables y verificadas |
| 6. Backend y API | Servicios, endpoints, validación y errores | API persistente y validada |
| 7. Autenticación y seguridad | Registro, sesiones, recuperación, CSRF y controles | Flujos probados y secretos fuera del repo |
| 8. Portal comunitario | Perfiles, muro, comentarios, reacciones y notificaciones | Operaciones persistentes y privacidad probada |
| 9. Roles y moderación | RBAC, solicitudes, invitaciones, reportes y auditoría | Pruebas de autorización positiva y negativa |
| 10. Administración | Dashboard y CRUD editorial, usuarios y configuración | Cambios editoriales visibles públicamente sin redeploy |
| 11. R2 y almacenamiento | Subidas, validación, metadatos y permisos | Archivos almacenados y servidos de forma segura |
| 12. Integración editorial | Fuentes, filtros, buscador, spoilers e i18n | Contenido conectado y trazable |
| 13. Auditoría y pruebas | QA, seguridad, accesibilidad, SEO y rendimiento | Informe de pruebas con resultados reales |
| 14. Preparación de producción | Variables, bindings, documentación y despliegue autorizado | Checklist de producción completo; despliegue solo con autorización |

## Reglas de trabajo

- Trabajar en ramas de funcionalidad y Pull Requests cuando el cambio lo justifique.
- No sobrescribir trabajo existente ni forzar cambios de rama.
- Ejecutar `npm run check` y `npm run build` cuando el entorno esté disponible.
- No afirmar que los tests pasaron si no se ejecutaron.
- Separar claramente pruebas locales, simuladas y pruebas contra Cloudflare real.
- No crear recursos Cloudflare ni desplegar sin autorización.
- Registrar archivos modificados, decisiones, pruebas y pendientes en cada entrega.

## Estado de trabajo

- **Fase 1 — Arquitectura y preparación:** implementación inicial en PR #1; CI y validación técnica deben confirmarse antes de cerrarla.
- **Fase 2 — Sistema visual:** implementación compartida en PR #2; CI y comprobaciones manuales documentadas en `docs/phase-2-validation.md`.
- D1, R2, autenticación, API y portal todavía no implementados.

## Evidencias de Fase 2

- `docs/design-system.md`: tokens, tipografía, contraste calculado, patrones, responsive y accesibilidad.
- `docs/phase-2-validation.md`: registro de comprobaciones y criterios de cierre.
- `src/styles/global.css`: tokens y patrones globales reutilizables.
- `src/layouts/BaseLayout.astro`: tipografías y metadatos compartidos.
- `src/components/`: header, footer, botones y tarjetas compartidas.
- `src/pages/index.astro`: portada compuesta con componentes reutilizables.
- `.github/workflows/visual-system.yml`: validación de Astro y build.
