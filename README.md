# WAR-BOTS — Módulo 2: La Chatarrería, Desguace y Subastas (v2)

Microservicio autónomo alineado con los documentos oficiales v2:
- `guia-tecnica-chatarreria-15773-v2.pdf`
- `proyecto-topicos-202715-v2.pdf`
- `reglamento-oficial-juego-robots-v2.pdf`

Base de datos propia: **`chatarreria_db`** (MongoDB).

## Estructura del Repositorio
```text
war-bots-chatarreria-v2/
├── .github/workflows/ci-cd.yml   # CI (lint, build, tests) + CD automático en main
├── .env.example
├── CONTRIBUTING.md               # Reglas GitFlow del equipo de 3 personas
├── docker-compose.yml            # MongoDB local opcional
├── docs/
│   ├── openapi.json              # Contrato OpenAPI 3.0 de las APIs 11–20
│   └── puntos-abiertos.md        # Checklist de acuerdos con M1/M3/M4
├── backend/                      # NestJS + TypeScript + Mongoose + Swagger + Jest/Supertest
└── frontend/                     # Next.js (App Router) + TypeScript
```

## Estrategia GitFlow
- `main`: rama estable con CD automático.
- `develop`: rama activa de integración del equipo.
- `feature/*`: creadas desde `develop`, integradas vía Pull Request con CI en verde.
- Ver detalles completos en [CONTRIBUTING.md](./CONTRIBUTING.md).

## Inicio Rápido (VS Code)
1. **Backend**:
   ```bash
   cp .env.example backend/.env
   docker compose up -d mongodb        # opcional si usas MongoDB Atlas
   cd backend
   npm install
   npm run start:dev
   ```
   - Swagger UI: `http://localhost:3002/docs`
   - Prefijo API: `http://localhost:3002/api/v1/chatarreria`
   - Pruebas:
     ```bash
     npm run lint
     npm run build
     npm test
     npm run test:e2e
     ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   - App: `http://localhost:3000`

## Despliegue Continuo (CD) — GitHub Secrets
El workflow [ci-cd.yml](./.github/workflows/ci-cd.yml) ejecuta **CI** en PRs hacia `develop`/`main` y **CD** en push/merge a `main`. Configura estos secrets en **GitHub → Settings → Secrets and variables → Actions**:
- `BACKEND_DEPLOY_HOOK_URL`: Deploy Hook HTTPS de **Render** o **Railway** para `backend/`.
- `FRONTEND_DEPLOY_HOOK_URL`: Deploy Hook HTTPS de **Vercel** para `frontend/`.
- Variables de entorno en los proveedores de nube: `MONGODB_URI`, `USE_MOCKS`, `M1_TIENDA_BASE_URL`, `M3_GARAJE_BASE_URL`, `M4_ARENA_BASE_URL`, `CORS_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`.
