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

## Stack previsto

- Astro + TypeScript.
- Cloudflare Workers.
- Cloudflare D1 para datos estructurados.
- Cloudflare R2 para archivos.
- GitHub para control de versiones.

La configuración final de dependencias y bindings se validará durante la fase técnica. No se guardarán datos de usuarios o publicaciones en memoria ni en archivos JSON como sustituto de D1.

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

Los identificadores de D1, nombres reales de buckets y secretos se incorporarán únicamente después de crear los recursos en la cuenta Cloudflare correspondiente. No se inventan IDs ni credenciales.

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
