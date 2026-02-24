# Restaurant Landing Platform (Monorepo)

Estructura base de una aplicación productiva con **frontend** y **backend** para un restaurante.

## Estructura principal

- `apps/frontend`: Landing page con botón central de reserva.
- `apps/backend`: API REST preparada para manejar reservas.
- `packages/shared`: Tipos y utilidades compartidas entre servicios.
- `infra`: Docker, Nginx y scripts de infraestructura.
- `docs`: Documentación técnica.
- `.github/workflows`: Pipeline de CI.

## Inicio rápido

```bash
npm install
npm run dev:backend
npm run dev:frontend
```

Frontend por defecto: `http://localhost:3000`  
Backend por defecto: `http://localhost:4000`

## Objetivo

Este proyecto está preparado como **cascarón robusto** para aprender cómo se organizan proyectos reales de producción, aunque su funcionalidad sea mínima por ahora.
