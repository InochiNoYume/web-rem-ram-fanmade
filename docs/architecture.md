# Arquitectura técnica — Duality Archive

## Estado

Documento de arquitectura inicial de la fase 1. Es una propuesta técnica que se verificará con dependencias, entorno local y recursos reales antes de cerrar la fase.

## Decisión principal

Un único proyecto Astro + TypeScript desplegado como Cloudflare Worker. Las páginas públicas, el portal, la administración y la API compartirán la misma aplicación y una capa de servicios de dominio. No se crearán dos backends independientes.

## Capas

1. **Presentación Astro:** páginas públicas, portal y administración; componentes accesibles y layouts compartidos.
2. **Rutas de servidor/API:** endpoints Astro bajo `src/pages/api`, con validación de entrada y respuestas consistentes.
3. **Servicios de dominio:** autenticación, perfiles, publicaciones, moderación, RBAC y contenido editorial, sin depender de componentes visuales.
4. **Persistencia:** repositorios D1 con consultas parametrizadas y migraciones versionadas.
5. **Archivos:** R2 para medios; D1 conserva metadatos, claves, licencias, créditos y relaciones.
6. **Auditoría:** acciones sensibles registradas en D1 con actor, acción, objetivo y fecha.

## Cloudflare Workers Static Assets

La plataforma de ejecución elegida es Cloudflare Workers con Workers Static Assets, no Pages. La configuración versionada está en `wrangler.jsonc`:

- `main`: `./dist/_worker.js/index.js`, salida del adaptador Astro para renderizado bajo demanda.
- `assets.directory`: `./dist`, archivos generados por Astro.
- `assets.binding`: `ASSETS`.
- Observabilidad habilitada en la configuración del Worker.

D1 se utilizará para datos relacionales y R2 para avatares y contenido multimedia. Los secretos de sesión y proveedores externos se configurarán como secretos del Worker, nunca en el repositorio.

No se crearán bases de datos, buckets, dominios ni despliegues desde esta fase. Los bindings se incorporarán cuando existan los recursos reales y el usuario autorice las operaciones externas correspondientes. El nombre del Worker es una identificación técnica inicial, no una prueba de que el recurso exista en la cuenta Cloudflare.

## Autenticación

La autenticación se implementará en servidor. Las contraseñas se almacenarán únicamente mediante un algoritmo de hash resistente y adecuado al runtime; nunca en texto plano. Las sesiones serán revocables y se identificarán mediante cookies HttpOnly, Secure en producción y SameSite apropiado. Las operaciones mutables tendrán protección CSRF, validación de origen y límites de frecuencia. La recuperación no revelará si una cuenta existe.

## Autorización

RBAC con permisos explícitos, asignaciones en D1 y verificación en cada operación del servidor. Los roles recibidos desde el navegador no serán confiables. No se permitirá escalar privilegios: cada actor solo podrá conceder roles que esté autorizado a administrar. Las funciones críticas de owner/admin tendrán controles separados.

Roles iniciales definidos por la especificación: visitor, member, contributor, moderator, editor, manager, admin y owner.

## Comunidad y seguridad de menores

La primera versión no tendrá mensajes privados. Habrá normas visibles, reportes, límites de frecuencia y herramientas de moderación. Testimonios y aportaciones que requieran comprobar autoría o autorización tendrán revisión previa. Las publicaciones ordinarias podrán publicarse tras validaciones. Se minimizarán los datos personales y nunca se expondrán correos en perfiles.

## Contenido editorial

Las entidades editoriales se administrarán desde /admin y se consultarán desde páginas públicas. Los cambios publicados deben aparecer sin modificar código ni desplegar otra vez. Se conservarán fuentes, créditos, procedencia, estado de publicación y revisiones. No se inventarán hechos canónicos, estadísticas ni testimonios.

## Internacionalización

El documento de planificación adjunto indica español como idioma predeterminado y japonés e inglés como idiomas secundarios. La arquitectura debe permitir traducciones sin duplicar entidades ni rutas de contenido. Se validará el alcance de la primera entrega antes de poblar traducciones.

## Estructura prevista

```text
src/
  components/
  layouts/
  pages/
    index.astro
    personajes/
    universo/
    galeria/
    multimedia/
    comunidad/
    guia/
    acerca/
    portal/
    admin/
    api/
  lib/
    auth/
    db/
    rbac/
    validation/
  services/
  styles/
  i18n/
migrations/
tests/
docs/
public/
```

La estructura se ajustará a las convenciones reales de Astro y Cloudflare. No se crearán carpetas vacías como sustituto de funcionalidad.

## Riesgos y decisiones pendientes

- Crear D1 y R2 requiere recursos reales y sus identificadores; no están disponibles en el repositorio vacío.
- Recuperación de contraseña requiere definir un proveedor de correo o un flujo manual seguro. No se enviarán correos sin configuración y consentimiento.
- El vídeo ambiental y las imágenes requieren material propio, autorizado o con licencia compatible.
- Los datos canónicos deben incorporar fuentes verificables.
- Los idiomas japonés e inglés requieren traducciones revisadas; no se generarán traducciones ficticias como contenido definitivo.
- Los límites y costes de Cloudflare deben revisarse antes de habilitar servicios externos.
