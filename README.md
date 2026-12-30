# Rem & Ram FanMade

Web fanmade independiente dedicada a Rem, Ram y al universo de *Re:Zero − Starting Life in Another World*.

> Proyecto de fans, no oficial y sin afiliación con los titulares de derechos de Re:Zero.

## Estado del proyecto

**Fase actual: 3/14 — Web pública en implementación y revisión.**

Este repositorio se construye por fases verificables. La existencia de una pantalla o componente no significa que el módulo esté terminado. Las funciones que dependan de servicios Cloudflare reales se marcarán como pendientes hasta disponer de sus bindings y credenciales.

## Objetivo

Crear una web fanmade completa para Rem y Ram, con:

- Web pública: inicio, perfiles de personajes, historias y cronología, galería, multimedia, noticias, comunidad, guía y acerca del proyecto.
- Portal comunitario: autenticación, perfiles, publicaciones, comentarios, reacciones, contribuciones y notificaciones.
- Administración privada: contenido de la web, usuarios, roles, moderación, reportes, configuración y auditoría.
- Backend en Cloudflare Workers, base de datos D1 y almacenamiento R2.

## Stack y despliegue

- Astro 6 + TypeScript.
- Cloudflare Workers con Workers Static Assets (no Cloudflare Pages).
- Cloudflare D1 para datos estructurados (pendiente de crear y enlazar).
- Cloudflare R2 para archivos (pendiente de crear y enlazar).
- Wrangler 4 para desarrollo, tipado y despliegue.
- GitHub para control de versiones.

`wrangler.jsonc` apunta al Worker generado por el adaptador Astro y sirve los archivos de `dist` mediante el binding `ASSETS`. Los bindings de D1 y R2 se incorporarán cuando existan los recursos reales. No se guardarán datos de usuarios o publicaciones en memoria ni en archivos JSON como sustituto de D1.

## Desarrollo local

Requisitos previstos: Node.js 22.12 o superior y npm.

```bash
npm install
npm run dev
```

Comprobaciones:

```bash
npm run check
npm run build
```

## Documentación

- [Arquitectura](docs/architecture.md)
- [Plan de implementación](docs/implementation-plan.md)

## Configuración Cloudflare

La configuración base de Workers Static Assets está en `wrangler.jsonc`. Para preparar el entorno local, instala dependencias y ejecuta `npm run dev`. `npm run cf-typegen` genera los tipos de bindings una vez que se definan en la configuración.

Los identificadores de D1, nombres reales de buckets y secretos se incorporarán únicamente después de crear los recursos en la cuenta Cloudflare correspondiente. No se inventan IDs ni credenciales. El script `npm run deploy` está preparado, pero cualquier despliegue o creación de recursos debe contar con autorización explícita.

## Principios obligatorios

- Seguridad y permisos aplicados en backend.
- Privacidad por defecto; nunca exponer correos ni datos de autenticación.
- Moderación y reportes; sin mensajes privados entre usuarios en la primera versión.
- No inventar hechos canónicos, fuentes, testimonios ni estadísticas.
- No publicar material gráfico o audiovisual sin autorización o licencia compatible.
- No afirmar que pruebas o despliegues se completaron si no se ejecutaron.
- No crear recursos externos que puedan generar costes sin autorización.

## Estado de las integraciones

D1, R2, autenticación y API persistente todavía no están configurados. Se implementarán en sus fases correspondientes y se documentará cada requisito externo.
