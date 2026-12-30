# Plan de implementación — 14 fases

Este plan conserva la planificación maestra de Rem Ram FanMade — Duality Archive. Cada fase debe terminar con evidencias, pruebas ejecutadas y pendientes explícitos. No se marca una fase como completada solo porque exista una interfaz.

| Fase | Alcance | Criterio de salida |
|---|---|---|
| 1. Arquitectura y preparación | Estructura, stack, documentación, compatibilidad y convenciones | Proyecto inicial reproducible y decisiones técnicas documentadas |
| 2. Sistema visual | Tokens, tipografía, componentes, navegación y responsive | Sistema visual compartido implementado, compilado y con validación documentada |
| 3. Web pública | Nueve rutas públicas editoriales | Rutas completas, navegación y contenido fundamentado |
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
- Ejecutar `npm run check` y `npm run build` cuando el entorno esté disponible.
- No afirmar que los tests pasaron si no se ejecutaron.
- Separar claramente pruebas locales, simuladas y pruebas contra Cloudflare real.
- No crear recursos Cloudflare ni desplegar sin autorización.
- Registrar archivos modificados, decisiones, pruebas y pendientes en cada entrega.

## Estado de trabajo

- **Fase 1 — Arquitectura y preparación:** configuración base en PR #1. CI y validación técnica pendientes de confirmación.
- **Fase 2 — Sistema visual:** componentes y estilos compartidos en PR #2. CI y pruebas manuales pendientes.
- **Fase 3 — Web pública:** nueve rutas implementadas en PR #3. Se mejoraron las fichas introductorias, los criterios de fuentes y la indicación semántica de la navegación. CI y revisión manual siguen pendientes.
- **Fases 4–14:** no implementadas todavía. La comunidad de esta fase es una página informativa, no un portal funcional.

## Evidencias de Fase 3

Rutas creadas:
- `/` — portada.
- `/personajes` — índice de personajes.
- `/personajes/rem` — ficha introductoria de Rem.
- `/personajes/ram` — ficha introductoria de Ram.
- `/cronologia` — criterios y estructura de cronología.
- `/galeria` — política y estructura de colección visual.
- `/noticias` — estado de novedades, sin publicaciones ficticias.
- `/comunidad` — información del futuro portal, sin simular autenticación.
- `/faq` — preguntas frecuentes.

Componentes:
- `src/components/EditorialPage.astro`: plantilla compartida para páginas editoriales.
- `src/components/SiteHeader.astro`: navegación a rutas reales e indicación de página actual con `aria-current`.
- `src/styles/global.css`: estilos editoriales responsive.

Límites y pendientes:
- Las fichas de Rem y Ram son introductorias y enlazan al perfil oficial del anime; el análisis por arco queda pendiente.
- La cronología no contiene todavía una secuencia detallada de acontecimientos.
- Galería y noticias no incluyen contenido dinámico ni archivos de terceros.
- Comunidad no ofrece registro, perfiles ni publicaciones; requiere fases posteriores.
- Las comprobaciones automatizadas de la rama y las pruebas manuales de navegador no tienen aún resultados confirmados.
