const INVENTARIO_DEMO = [
  { id: 'item-001', nombre_item: 'Láser Plasma X', hp: '20%', remate: '$10.00', estado: 'En M1' },
  { id: 'item-002', nombre_item: 'Escudo Titán T1', hp: '18%', remate: '$54.00', estado: 'En M1' },
  { id: 'item-003', nombre_item: 'Chasis Titán MK-II', hp: '14%', remate: '$84.00', estado: 'En M1' },
];

const SUBASTAS_DEMO = [
  {
    subasta_id: 'SUB-042',
    titulo: 'Robot «IronClaw»',
    detalle: 'Chasis + 1 Arma adjunta · Se entrega reacondicionado en M3 con HP 50%',
    base: '$150',
    lider: '$340 (PilotoAlpha)',
    cierre: '02:45',
  },
  {
    subasta_id: 'SUB-043',
    titulo: 'Robot «Scrap-07»',
    detalle: 'Chasis Nudo embargado (HP < 25%) · Fallback automático ante 409',
    base: '$150',
    lider: '$210 (BotMaster)',
    cierre: '08:12',
  },
];

export default function HomePage() {
  const apiBase =
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    'http://localhost:3002/api/v1/chatarreria';

  return (
    <div className="container">
      <header className="topbar">
        <div>
          <strong>LA CHATARRERÍA Y SUBASTAS</strong>
          <div className="muted">WAR-BOTS · Módulo 2 · API: {apiBase}</div>
        </div>
        <nav className="nav">
          <span className="pill pill-active">Subastas en vivo · API 20</span>
          <span className="pill">Inventario · API 11</span>
          <span className="pill">Historial remates · API 18</span>
        </nav>
        <span className="pill">Piloto: NeoPilot · Saldo: $1,000</span>
      </header>

      <main className="grid">
        <section className="card">
          <h2>
            Subastas activas de robots embargados
            <span className="badge">APIs 14, 15, 16, 20</span>
          </h2>
          {SUBASTAS_DEMO.map((sub) => (
            <div key={sub.subasta_id} className="subcard">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <strong>
                  #{sub.subasta_id} · {sub.titulo}
                </strong>
                <span className="badge">Cierra en {sub.cierre}</span>
              </div>
              <div className="muted" style={{ marginBottom: 6 }}>
                {sub.detalle} · Base: {sub.base}
              </div>
              <div>
                Oferta líder: <strong>{sub.lider}</strong>
              </div>
            </div>
          ))}
          <div className="muted">
            Operaciones de administración / cierre: Crear subasta (API 14) · Cerrar y adjudicar (API 16)
          </div>
        </section>

        <div style={{ display: 'grid', gap: '1.25rem' }}>
          <section className="card">
            <h2>
              Inventario embargado y tasación
              <span className="badge">APIs 11, 12, 17</span>
            </h2>
            <div className="formula">
              precio_remate = precio_lista × 0.5 × (HP_actual / HP_max)
            </div>
            <table>
              <thead>
                <tr>
                  <th>Artículo</th>
                  <th>HP emb.</th>
                  <th>Remate</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {INVENTARIO_DEMO.map((item) => (
                  <tr key={item.id}>
                    <td>{item.nombre_item}</td>
                    <td>{item.hp}</td>
                    <td>{item.remate}</td>
                    <td>
                      <span className="badge">{item.estado}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted" style={{ marginBottom: 0 }}>
              Sin tope del 80%. Al venderse en M1 se descuenta atómicamente vía API 13.
            </p>
          </section>

          <section className="card">
            <h2>
              Chatarra Express (Venta directa)
              <span className="badge">API 19</span>
            </h2>
            <p className="muted" style={{ marginTop: 0 }}>
              Vende piezas usadas de tu Garaje M3 por liquidez inmediata (flujo de 5 pasos).
            </p>
            <div className="subcard" style={{ marginBottom: 0 }}>
              <div className="muted">Pieza seleccionada de inventario M3 (API 24)</div>
              <strong>Sierra Hidráulica Usada · Pago estimado: $10.00</strong>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        Integración: recibe embargos de M4 (API 12), notifica a M1 (API 08), valida/cobra/transfiere en M3 (APIs 22–26).
        · Base de datos: <code>chatarreria_db</code>
      </footer>
    </div>
  );
}
