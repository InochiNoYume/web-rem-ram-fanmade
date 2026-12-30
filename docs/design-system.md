# Sistema visual — Duality Archive

**Estado:** primera base compartida de la Fase 2. No equivale a una auditoría de accesibilidad ni a la aprobación de la fase.

## Dirección de arte

Duality Archive combina una interfaz editorial oscura con una identidad cromática dividida: azul frío para Rem y rosa suave para Ram. La interfaz prioriza lectura, jerarquía, espacios amplios y superficies discretas. No se utilizan tarjetas SaaS genéricas, neón dominante ni fondos morados.

## Tokens

| Grupo | Token | Valor |
|---|---|---|
| Superficies | `--color-canvas` | `#15171B` |
| Superficies | `--color-surface` | `#1C2026` |
| Superficies | `--color-surface-raised` | `#242A32` |
| Texto | `--color-text` | `#EDF1F5` |
| Texto secundario | `--color-text-muted` | `#A4ADBA` |
| Rem | `--color-rem` | `#69B8F2` |
| Ram | `--color-ram` | `#F09AB9` |
| Estado | success / warning / danger | verde suave / ámbar / rojo suave |
| Bordes | `--color-border` | blanco frío al 14% |
| Tipografía | `--font-display` | Geologica |
| Tipografía técnica | `--font-mono` | IBM Plex Mono |

La escala de espaciado usa `--space-1` a `--space-12`; radios compartidos: `--radius-sm` a `--radius-xl`. El ancho de contenido se controla con `--content-width`.

## Patrones compartidos

- Navegación: marca estable, enlaces de una línea y desplazamiento horizontal accesible en pantallas pequeñas.
- Botones: variantes primaria y discreta, altura mínima de 46 px y estados hover/focus.
- Tarjetas: `.surface-card`, `.content-panel` y `.archive-item`.
- Metadatos: `.meta-label` y etiquetas `.tag`, `.tag-rem`, `.tag-ram`.
- Formularios: `.field` con etiquetas visibles, controles de ancho completo y foco identificable.
- Avisos: `.notice` y variantes de warning/danger.
- Contenedores: `.page-shell` y `.page-section`.

## Responsive

- Escritorio: navegación en línea y composiciones de dos o tres columnas.
- Hasta 900 px: reducción de separación y reorganización del bloque comunitario.
- Hasta 760 px: navegación desplazable horizontalmente, hero y secciones en una columna.
- Hasta 420 px: ajuste de tipografía, tarjetas y acciones a pantallas estrechas.
- El documento conserva un mínimo de 320 px de ancho; se debe comprobar en navegador que no aparezca overflow horizontal.

## Accesibilidad y movimiento

- Idioma del documento: español.
- Enlace para saltar al contenido principal.
- Indicador de foco visible y contraste reforzado en texto secundario.
- Etiquetas de navegación y estructura semántica en la portada.
- Respeto de `prefers-reduced-motion`.
- Los colores Rem/Ram no deben ser el único medio para comunicar estados o categorías.

## Pendientes de verificación

1. Ejecutar `npm run check` y `npm run build` en un entorno con dependencias instaladas.
2. Verificar teclado, lector de pantalla, zoom al 200%, contraste WCAG y anchuras 320/375/768/1024 px.
3. Confirmar comportamiento real de la navegación en dispositivos táctiles.
4. Revisar la carga externa de Google Fonts y decidir fallback/autoalojamiento antes de producción.
5. Aplicar estos patrones a páginas reales cuando avance la Fase 3.

No se declara conformidad WCAG ni se reportan pruebas que todavía no se han ejecutado.
