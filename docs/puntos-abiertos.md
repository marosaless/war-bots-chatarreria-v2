# Puntos Abiertos de Integración (M1 / M3 / M4)

Checklist de decisiones técnicas pendientes por acordar entre los equipos de WAR-BOTS antes de pasar a integración productiva (referencia: `guia-tecnica-chatarreria-15773-v2.pdf`, sección 5).

- [ ] **Autenticación y autorización entre módulos**: definir si las llamadas servicio-a-servicio (M1→M2, M4→M2, M2→M3, M2→M1) usarán JWT de servicio, `x-api-key` o mTLS.
- [ ] **Autorización administrativa**: definir qué roles/tokens pueden invocar `POST /subasta/crear` (API 14) y `POST /subasta/cerrar` (API 16).
- [ ] **Idempotencia en operaciones con efectos persistentes**: acordar cabecera estándar (`Idempotency-Key`) y comportamiento ante reintentos en:
  - `POST /api/v1/chatarreria/recepcion-desecho` (API 12)
  - `POST /api/v1/chatarreria/descontar-stock` (API 13)
  - `POST /api/v1/chatarreria/subasta/cerrar` (API 16)
  - `POST /api/v1/chatarreria/chatarra-express` (API 19)
  - `PUT /api/v1/jugadores/:id/saldo` (API 23 de M3 — uso de `referencia_operacion`)
- [ ] **Catálogo de códigos de error estandarizados** entre M1, M2 y M3 (ej. `SALDO_INSUFICIENTE` en `409 Conflict`, `ITEM_NO_DISPONIBLE`, `EMBARGO_INVALIDO_HP`, `SUBASTA_CERRADA`, `PIEZA_NO_PERTENECE`).
- [ ] **Estrategia de compensación (Saga / rollback)** si en API 19 (`chatarra-express`) falla el abono en M3 después de retirar la pieza en `embargo-piezas`, o si en API 16 falla `POST /inventario` después de debitar en `PUT /saldo`.
- [ ] **Trazabilidad distribuida**: definir cabecera de correlación (`x-request-id` / `x-trace-id`) para depurar flujos M4 → M2 → M1 y M2 → M3.
- [ ] **Formato exacto de `imagen_url` y `piezas_adjuntas`**: confirmar con M1/M3/M4 si las imágenes viven en CDN externo o URL relativa, y confirmar el contrato exacto de `piezas_adjuntas` en API 25.
