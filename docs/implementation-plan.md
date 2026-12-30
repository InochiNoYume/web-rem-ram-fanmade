# Plan de implementación — Rem & Ram FanMade

Este plan define la construcción de una web fanmade independiente dedicada a Rem y Ram dentro del universo de Re:Zero. Cada fase debe terminar con evidencias, pruebas ejecutadas y pendientes explícitos. No se marca una fase como completada solo porque exista una interfaz.

| Fase | Alcance | Criterio de salida |
|---|---|---|
| 1. Arquitectura y preparación | Estructura, stack, documentación, compatibilidad y convenciones | Proyecto inicial reproducible y decisiones técnicas documentadas |
| 2. Sistema visual | Tokens, tipografía, componentes, navegación y responsive | Sistema visual compartido implementado, compilado y con validación documentada |
| 3. Web pública | Nueve rutas públicas | Rutas completas, navegación y contenido fundamentado |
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
- GitHub Actions no se utiliza como fuente de validación; la compilación, despliegue y verificación se realizan mediante Cloudflare Workers Builds/Worker.

## Estado de trabajo

- **Fase 1 — Arquitectura y preparación:** configuración base en PR #1. Validación de Worker pendiente.
- **Fase 2 — Sistema visual:** componentes y estilos compartidos en PR #2. Pruebas manuales pendientes.
- **Fase 3 — Web pública:** nueve rutas implementadas en PR #3. Revisión visual, rutas y build de Cloudflare pendientes.
- **Fases 4–14:** no implementadas todavía. La comunidad de esta fase es una página informativa, no un portal funcional.

## Rutas públicas actuales

- `/` — inicio de Rem & Ram FanMade.
- `/personajes` — índice de personajes.
- `/personajes/rem` — ficha introductoria de Rem.
- `/personajes/ram` — ficha introductoria de Ram.
- `/cronologia` — criterios y estructura de cronología.
- `/galeria` — estructura y créditos de la galería.
- `/noticias` — novedades del proyecto.
- `/comunidad` — información del futuro portal.
- `/faq` — preguntas frecuentes.

## Límites y pendientes

- Las fichas de Rem y Ram son introductorias y enlazan al perfil oficial del anime; el análisis por arco queda pendiente.
- La cronología no contiene todavía una secuencia detallada de acontecimientos.
- Galería y noticias no incluyen contenido dinámico ni archivos de terceros.
- Comunidad no ofrece registro, perfiles ni publicaciones; requiere fases posteriores.
- Las comprobaciones de navegador y los resultados de Cloudflare deben documentarse antes de cerrar las fases.
