# Arquitectura inicial

## Objetivo
Landing de restaurante con estructura productiva orientada a evolución por fases.

## Capas

1. **Frontend (Next.js)**
   - Presenta marca, propuesta de valor y CTA de reserva.
   - Futuro: formulario y consumo de API.

2. **Backend (Express + TypeScript)**
   - Endpoints de salud y reservas.
   - Validación con Zod.
   - Preparado para incorporar DB.

3. **Shared package**
   - Contratos y tipos comunes.

4. **Infraestructura**
   - Dockerfiles por servicio.
   - Compose para desarrollo local.
   - Nginx para gateway/proxy.

## Próximos pasos sugeridos

- Agregar persistencia (PostgreSQL + ORM).
- Implementar autenticación para panel admin.
- Añadir observabilidad (logs estructurados, métricas, trazas).
- Añadir CI con tests reales y cobertura.
