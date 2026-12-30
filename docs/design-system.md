# Dirección visual — Rem & Ram FanMade

**Versión:** 2.0 · **Estado:** rediseño visual implementado en la portada y aplicado como base a las páginas interiores. Validación de navegador y Cloudflare pendiente.

## Referencias oficiales del proyecto

La identidad visual se construye a partir de tres referencias complementarias, sin copiar literalmente sus diseños:

1. **Fan Zero** — https://fan-zero.neocities.org/ — referencia para la naturaleza de una fan page de Re:Zero, su contenido temático y el sentido de comunidad de fans.
2. **Nicolas Vela** — https://nicolasvela.com/ — referencia para la ambición de una experiencia web completa, presentación cuidada y atención a las secciones.
3. **Portafolio INOCHI** — referencia principal para el lenguaje visual: composición, personalidad, tipografía, gradientes, superficies, detalles gráficos y acabado general.

## Principios no negociables

- La web se presenta como **Rem & Ram FanMade**, no como Duality Archive ni como un gestor documental.
- No usar plantillas SaaS, dashboards, diseños genéricos de tarjetas repetidas ni estética de portfolio editorial corporativo.
- Rem y Ram son el centro de la experiencia y deben tener presencia visual real mediante recursos gráficos o imágenes con procedencia y derechos de uso comprobados.
- Cada sección debe tener ritmo, composición y jerarquía propios.
- La paleta azul Rem / rosa Ram debe convivir en transiciones y composiciones, no limitarse a dos etiquetas.
- Gradientes, capas, formas, fondos, tipografía expresiva y microinteracciones se usan para construir una identidad reconocible.
- El contenido funcional y los avisos de derechos deben seguir siendo claros.
- En móvil se conserva la personalidad del diseño; no se reduce a una lista genérica de bloques.

## Dirección cromática

- Fondo profundo: `#11131A`.
- Superficie principal: `#191D27`.
- Azul Rem: `#68BAF3`.
- Rosa Ram: `#F18EB7`.
- Lavanda de transición: `#C4A8ED`.
- Texto principal: `#EDF1F5`.
- Texto secundario: `#AAB3C1`.

Los colores no son el único medio para comunicar estados o categorías. Los gradientes deben conservar contraste suficiente y no utilizarse detrás de texto pequeño sin una capa de protección.

## Tipografía y composición

- Geologica para títulos e interfaz.
- IBM Plex Mono para rótulos, índices y microcopy.
- Titulares grandes, con jerarquía marcada y composición adaptable.
- Formas gráficas y elementos superpuestos únicamente cuando no comprometan lectura ni foco.
- Secciones diferenciadas: hero inmersivo, introducción, áreas de exploración, contenido temático y footer de identidad.
- No convertir todos los contenidos en tarjetas. Alternar bandas, composiciones divididas, módulos visuales, listas y superficies.

## Implementación actual

- La portada utiliza el sistema `rr-*`: hero de identidad dual, composición gráfica Rem/Ram, bienvenida, módulos de exploración y enlaces secundarios.
- Cabecera y pie comparten la identidad Rem & Ram FanMade.
- Las páginas interiores reciben un tratamiento con gradientes, tipografía expresiva y superficies diferenciadas.
- Las formas de la portada son recursos CSS originales; **no sustituyen ilustraciones oficiales ni se presentan como retratos de Rem o Ram**.
- Las imágenes de personajes se incorporarán cuando se verifique la fuente, autorización o licencia de uso.

## Accesibilidad y responsive

- Documento en español (`lang="es"`).
- Navegación por teclado, foco visible y enlace para saltar al contenido.
- Soporte desde 320 CSS px y zoom de navegador.
- Respeto de `prefers-reduced-motion`.
- Contraste de texto revisado para fondos sólidos; gradientes, transparencias e imágenes requieren comprobación contextual.
- Las formas decorativas son no semánticas y no deben interferir con lectores de pantalla.

## Validación pendiente

- Ejecutar compilación y despliegue en Cloudflare Workers Builds.
- Revisar la portada y cada ruta interior en navegador real.
- Comprobar 320, 375, 768, 1024 y escritorio amplio.
- Revisar navegación por teclado, foco, zoom y reduced-motion.
- Sustituir o complementar las formas CSS de la portada con recursos visuales autorizados cuando estén disponibles.
- No cerrar la Fase 2 hasta completar estas comprobaciones.

GitHub Actions no es fuente de validación para este proyecto. La evidencia de compilación y despliegue debe proceder de Cloudflare Workers Builds y del Worker desplegado.
