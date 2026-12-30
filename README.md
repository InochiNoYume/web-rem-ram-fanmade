# Rem Ram FanMade — Duality Archive

Plataforma fanmade dedicada a Rem, Ram y al universo de *Re:Zero − Starting Life in Another World*.

> Proyecto independiente, no oficial y sin afiliación con los titulares de derechos de Re:Zero.

## Estado del proyecto

**Fase actual: 1/14 — Arquitectura y preparación.**

Este repositorio se está construyendo por fases verificables. La existencia de una pantalla o componente no significa que el módulo esté terminado. Las funciones que dependan de servicios Cloudflare reales se marcarán como pendientes hasta disponer de sus bindings y credenciales.

## Objetivo

Construir una plataforma editorial y comunitaria completa con:

- Web pública: inicio, personajes, universo, galería, multimedia, comunidad, guía y acerca.
- Portal comunitario: autenticación, perfiles, muro, comentarios, reacciones, testimonios, contribuciones y notificaciones.
- Administración: contenido editorial, usuarios, roles, moderación, reportes, configuración y auditoría.
- Backend único en Cloudflare Workers, base de datos D1 y almacenamiento R2.

## Stack y despliegue

- Astro 6 + TypeScript.
- Cloudflare Workers con Workers Static Assets (no Cloudflare Pages).
- Cloudflare D1 para datos estructurados (pendiente de crear y enlazar).
- Cloudflare R2 para archivos (pendiente de crear y enlazar).
- Wrangler 4 para desarrollo, tipado y despliegue.
- GitHub para control de versiones y CI.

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

Los identificadores de D1, nombres reales de buckets y secretos se incorporarán únicamente después de crear los recursos en la cuenta Cloudflare correspondiente. No se inventan IDs ni credenciales. El script `npm run deploy` está preparado, pero no se ha ejecutado: no se autoriza aquí ningún despliegue ni cambio DNS.

## Principios obligatorios

- Seguridad y permisos aplicados en backend.
- Privacidad por defecto; nunca exponer correos ni datos de autenticación.
- Moderación y reportes; sin mensajes privados entre usuarios en la primera versión.
- No inventar hechos canónicos, fuentes, testimonios ni estadísticas.
- No publicar material gráfico o audiovisual sin autorización o licencia compatible.
- No afirmar que pruebas o despliegues se completaron si no se ejecutaron.
- No desplegar ni crear recursos externos que puedan generar costes sin autorización.

## Estado de las integraciones

D1, R2, autenticación y API persistente todavía no están configurados. Se implementarán en sus fases correspondientes y se documentará cada requisito externo.
