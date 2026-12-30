# Sistema visual — Rem & Ram FanMade

**Versión:** 1.2 · **Estado:** implementación de Fase 2 en revisión técnica.

## 1. Dirección de arte

Rem & Ram FanMade combina una interfaz editorial oscura con una identidad cromática dividida: azul frío para Rem y rosa suave para Ram. La experiencia prioriza lectura, jerarquía, espacios amplios y superficies discretas. Se evitan tarjetas SaaS genéricas, neón dominante y fondos morados.

La dirección visual también toma como referencia el lenguaje de diseño del portafolio INOCHI: **Industrial Editorial + Digital Fantasy**. Esto significa una composición expresiva y cuidada, con jerarquía tipográfica marcada, detalles gráficos de inspiración anime, gradientes controlados, superficies redondeadas y secciones con personalidad visual. No se copiará literalmente el portafolio ni se trasladarán sus contenidos; se adaptará su calidad visual al universo Rem/Ram y al propósito de una web fanmade.

La mezcla debe conservar el carácter propio del proyecto:
- Web fanmade centrada en Rem y Ram, no una biblioteca ni un producto de gestión documental.
- Secciones claras para personajes, historias, galería, noticias y comunidad.
- Acentos azules y rosas para Rem y Ram.
- Gradientes sutiles como recurso de profundidad, nunca como fondo dominante.
- Imágenes y recursos anime solo cuando su procedencia y uso estén documentados.
- Radios coherentes y superficies con profundidad moderada, sin convertir cada sección en una tarjeta.
- Composiciones con ritmo visual, sin superposición de texto ni sacrificio de legibilidad.
- Experiencia responsive que conserve la intención visual en móvil y escritorio.

La paleta identifica personajes y acentos, pero nunca debe ser el único medio para comunicar información, estados o acciones. El contenido permanece en español; los rótulos técnicos breves pueden usar inglés como recurso de identidad.

## 2. Tokens de diseño

### Color
| Uso | Token | Valor |
|---|---|---|
| Fondo principal | `--color-canvas` | `#15171B` |
| Superficie | `--color-surface` | `#1C2026` |
| Superficie elevada | `--color-surface-raised` | `#242A32` |
| Superficie suave | `--color-surface-soft` | `#2B323C` |
| Texto principal | `--color-text` | `#EDF1F5` |
| Texto secundario | `--color-text-muted` | `#A4ADBA` |
| Texto terciario | `--color-text-subtle` | `#778290` |
| Acento Rem | `--color-rem` | `#69B8F2` |
| Acento Rem fuerte | `--color-rem-strong` | `#9BD2FA` |
| Acento Ram | `--color-ram` | `#F09AB9` |
| Acento Ram fuerte | `--color-ram-strong` | `#FFC0D4` |
| Éxito | `--color-success` | `#9BC9AD` |
| Advertencia | `--color-warning` | `#E9C58B` |
| Peligro | `--color-danger` | `#EE9B9B` |
| Borde | `--color-border` | blanco frío al 14% |
| Borde fuerte | `--color-border-strong` | blanco frío al 25% |

### Tipografía

- **Geologica:** títulos, texto de interfaz y lectura general.
- **IBM Plex Mono:** metadatos, índices, códigos y etiquetas.
- Se declaran familias de respaldo de sistema. La interfaz no debe depender de que Google Fonts esté disponible.
- Los títulos usan escalas fluidas con `clamp()`; el cuerpo conserva una lectura cómoda y alturas de línea generosas.

### Espaciado, radios y profundidad

- Espaciado: `--space-1` a `--space-12`.
- Radios: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`.
- Elevación: `--shadow-card`, de uso moderado y reservado a superficies que necesitan separación.
- Ancho editorial: `--content-width`.
- Foco: `--focus-ring`, compartido por enlaces y controles.

## 3. Contraste de la paleta

Cálculo de contraste relativo WCAG para los colores de texto/acento sobre los dos fondos principales. Son cálculos de pares de color sólidos; no certifican automáticamente el contraste de textos sobre imágenes, transparencias, gradientes o estados hover.

| Primer plano | Sobre canvas | Sobre surface |
|---|---:|---:|
| Texto principal `#EDF1F5` | 15.81:1 | 14.41:1 |
| Texto secundario `#A4ADBA` | 7.92:1 | 7.22:1 |
| Rem `#69B8F2` | 8.32:1 | 7.59:1 |
| Rem fuerte `#9BD2FA` | 11.10:1 | 10.12:1 |
| Ram `#F09AB9` | 8.57:1 | 7.81:1 |
| Ram fuerte `#FFC0D4` | 11.74:1 | 10.70:1 |

Los pares de texto mostrados superan 4.5:1 en estos fondos. Los bordes, indicadores no textuales, elementos translúcidos y combinaciones no incluidas necesitan evaluación contextual adicional.

## 4. Componentes y contratos

### Componentes Astro

- `SiteHeader.astro`: marca y navegación principal compartida. En móvil, la navegación se desplaza horizontalmente y mantiene los enlaces accesibles por teclado.
- `SiteFooter.astro`: identidad, aviso de proyecto fanmade y año dinámico.
- `Button.astro`: enlace con variantes `primary` y `quiet`; admite etiqueta y flecha decorativa. Solo debe usarse para navegación; acciones de formulario deben ser botones HTML reales.
- `ArchiveCard.astro`: tarjeta de sección con número, categoría, título, descripción y destino.
- `FormField.astro`: campo de entrada con etiqueta asociada, ayuda, requerido y error anunciado.
- `Notice.astro`: aviso informativo, advertencia o error con semántica de estado apropiada.

### Patrones CSS

- Botones: `.button`, `.button-primary`, `.button-quiet`.
- Tarjetas y paneles: `.surface-card`, `.content-panel`, `.archive-item`.
- Metadatos: `.meta-label`, `.archive-tag`.
- Etiquetas: `.tag`, `.tag-rem`, `.tag-ram`.
- Formularios: `.field`, con etiqueta visible y controles de ancho completo.
- Avisos: `.notice`, `.notice-warning`, `.notice-danger`.
- Contenedores: `.page-shell`, `.page-section`, `.page-heading`.

Los nombres de algunas clases conservan la nomenclatura interna heredada del primer prototipo; no representan el concepto ni la identidad pública de la web. Los componentes deben conservar semántica HTML nativa, nombres accesibles, foco visible y estados textuales.

## 5. Responsive

- **Escritorio:** navegación en línea; hero de dos columnas; secciones editoriales de dos o tres columnas.
- **Hasta 900 px:** reducción de separación y reorganización de la banda comunitaria.
- **Hasta 760 px:** navegación desplazable horizontalmente; hero y secciones en una columna.
- **Hasta 420 px:** ajuste de tipografía, tarjetas y acciones para pantallas estrechas.
- **Ancho mínimo de soporte:** 320 CSS px.
- Las tarjetas usan columnas mínimas flexibles para evitar que el texto fuerce el ancho del viewport.

## 6. Accesibilidad y movimiento

- Documento en español (`lang="es"`).
- Enlace visible al recibir foco para saltar al contenido principal.
- Indicador de foco consistente y de alto contraste.
- Navegación con nombre accesible.
- Jerarquía de encabezados y regiones principales identificadas.
- Texto alternativo o etiqueta accesible cuando el contenido visual comunique información.
- Los colores Rem/Ram no son el único indicador de categoría o estado.
- Respeto de `prefers-reduced-motion`; se eliminan desplazamientos y transiciones no esenciales.
- Objetivos interactivos con altura mínima prevista de 44–46 px.
- No se debe bloquear el zoom del navegador.

## 7. Alcance de esta fase

Incluido:
- Tokens y fundamentos globales.
- Tipografía y metadatos compartidos.
- Header, footer, botones, tarjetas, campos y avisos reutilizables.
- Portada compuesta con componentes compartidos.
- Responsive y estados de foco.
- Documentación y workflow de validación.

Fuera de alcance:
- Construcción de las páginas públicas completas (Fase 3).
- Portal funcional, autenticación, base de datos o panel de administración.
- Recursos multimedia finales (Fase 4).
- Auditoría completa de accesibilidad, rendimiento o seguridad (Fase 13).

## 8. Verificación

- La compilación y el despliegue se validan mediante Cloudflare Workers Builds/Worker; GitHub Actions no se considera fuente fiable de validación para este proyecto.
- Revisiones manuales pendientes de navegador: teclado, lector de pantalla, zoom 200%, reflow, viewport 320/375/768/1024 px, interacción táctil y contraste sobre todos los estados.
- La carga de Google Fonts sigue siendo externa; los fallbacks permiten lectura si el proveedor no responde. Evaluar autoalojamiento y privacidad antes de producción.
- No se declara conformidad WCAG ni se reportan pruebas que no hayan sido ejecutadas.
