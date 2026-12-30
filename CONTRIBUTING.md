# Guía de Contribución — GitFlow (Equipo de 3 personas)

Este repositorio usa **GitFlow** para coordinar el desarrollo del Módulo 2 en paralelo.

## Ramas principales
- `main`: código estable y desplegable. Cada push/merge dispara el pipeline de **CD** en GitHub Actions. **Prohibido hacer push directo.**
- `develop`: rama activa de integración donde convergen todas las features antes de liberar.

## Ramas temporales
| Prefijo | Sale de | Se integra en | Ejemplo |
|---------|---------|---------------|---------|
| `feature/*` | `develop` | `develop` (PR obligatorio) | `feature/bloque2-embargos-subastas` |
| `release/*` | `develop` | `main` y `develop` (PR + tag) | `release/v1.0.0` |
| `hotfix/*` | `main` | `main` y `develop` (PR urgente) | `hotfix/fix-atomic-stock` |

## Reglas del Pull Request (PR)
1. Crear la rama desde `develop` actualizado:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/<nombre-corto>
   ```
2. Mantener los commits atómicos siguiendo [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
3. Antes de abrir el PR, verificar localmente:
   ```bash
   cd backend
   npm run lint
   npm run build
   npm test
   npm run test:e2e
   ```
4. El PR requiere:
   - Pipeline **CI** en verde (`lint`, `build`, `test`, `test:e2e`).
   - Revisión de al menos **1 compañero**.
   - Sin credenciales ni archivos `.env` en el diff.
5. Para liberar una versión: crear `release/vX.Y.Z` desde `develop`, validar en pruebas, hacer merge por PR a `main` (etiquetar `vX.Y.Z`) y devolver los ajustes a `develop`.
