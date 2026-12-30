# Fase 2 — Registro de validación

**Rama:** `feat/duality-visual-system`  
**PR:** #2  
**Objetivo:** comprobar la base visual compartida sin desplegar servicios ni modificar DNS.

## Comprobaciones automatizadas

| Comprobación | Método | Estado |
|---|---|---|
| Tipado y diagnósticos Astro | `npm run check` | Pendiente de resultado CI |
| Compilación de producción | `npm run build` | Pendiente de resultado CI |
| Integridad del workflow | Inspección del YAML en GitHub | Configurado; ejecución en cola |
| Sincronización de rama | Lectura de archivos y PR en GitHub | Verificada |

Workflow: `.github/workflows/visual-system.yml`.

## Revisión de implementación

- [x] Tokens de color, tipografía, espacio, radios y foco.
- [x] Componentes Astro reutilizables para header, footer, botones, tarjetas, campos y avisos.
- [x] Portada compuesta mediante componentes compartidos.
- [x] Navegación móvil con desplazamiento horizontal.
- [x] Enlace para saltar al contenido principal.
- [x] Estilos de movimiento reducido.
- [x] Documentación del sistema y contratos de componentes.
- [x] Contraste relativo calculado para colores principales sobre canvas y surface.
- [ ] Confirmar `npm run check` y `npm run build` en CI.
- [ ] Verificación visual real en navegadores y dispositivos.
- [ ] Prueba de lector de pantalla y navegación completa solo con teclado.
- [ ] Prueba de zoom/reflow al 200% y viewport de 320 CSS px.

## Criterio de cierre

La fase puede considerarse implementada cuando CI pase y los archivos queden revisados. Las pruebas manuales de accesibilidad y dispositivos deben registrarse por separado; no se infiere su aprobación a partir de una compilación correcta.

No se ha realizado despliegue a Cloudflare, creado D1/R2, cambiado DNS ni fusionado la PR.
