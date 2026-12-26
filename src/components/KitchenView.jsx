import { useMemo, useState } from 'react';
import { ChefHat, Clock, Flame, CheckCircle2, ArrowRight } from 'lucide-react';
import { ORDER_STATUS_STEPS, ZONES } from '../data/mockData';

export default function KitchenView({ orders, tables, onAdvanceOrderStatus }) {
  const [filter, setFilter] = useState('active'); // 'active' | 'pagado' | 'preparando' | 'listo' | 'entregado'

  const counts = useMemo(
    () => ({
      pagado: orders.filter((o) => o.status === 'pagado').length,
      preparando: orders.filter((o) => o.status === 'preparando').length,
      listo: orders.filter((o) => o.status === 'listo').length,
      entregado: orders.filter((o) => o.status === 'entregado').length,
    }),
    [orders],
  );

  const visibleOrders = useMemo(() => {
    return orders.filter((o) => {
      if (filter === 'active') return o.status !== 'entregado';
      return o.status === filter;
    });
  }, [orders, filter]);

  const formatOrderTime = (iso) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
      ? '--:--'
      : d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <section>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">En cola (Nuevos)</div>
          <div className="kpi-value" style={{ color: 'var(--sky)' }}>
            {counts.pagado}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">En preparación</div>
          <div className="kpi-value" style={{ color: 'var(--amber)' }}>
            {counts.preparando}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Listos para servir</div>
          <div className="kpi-value" style={{ color: 'var(--emerald)' }}>
            {counts.listo}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Entregados hoy</div>
          <div className="kpi-value">{counts.entregado}</div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ChefHat size={20} color="var(--amber)" />
            <div>
              <h2 className="panel-title">Pantalla de Cocina &amp; Barra (KDS)</h2>
              <p className="panel-subtitle">
                Gestiona las comandas en tiempo real desde que ingresan hasta el pase
              </p>
            </div>
          </div>

          <div className="zone-tabs" style={{ marginBottom: 0 }}>
            {[
              { id: 'active', label: 'Activos' },
              { id: 'pagado', label: 'Por preparar' },
              { id: 'preparando', label: 'En preparación' },
              { id: 'listo', label: 'Listos' },
              { id: 'entregado', label: 'Entregados' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`zone-tab ${filter === tab.id ? 'active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {visibleOrders.length === 0 ? (
          <div className="empty-selection" style={{ marginBottom: 0 }}>
            No hay comandas en esta bandeja por el momento.
          </div>
        ) : (
          <div className="menu-grid">
            {visibleOrders.map((order) => {
              const table = tables.find((t) => t.id === order.tableId);
              const zoneLabel = ZONES.find((z) => z.id === table?.zone)?.label || '';
              const stepIdx = ORDER_STATUS_STEPS.findIndex((s) => s.key === order.status);
              const currentStep = ORDER_STATUS_STEPS[stepIdx];

              let nextLabel = '';
              if (order.status === 'pagado') nextLabel = 'Iniciar Preparación';
              else if (order.status === 'preparando') nextLabel = 'Marcar Listo para Servir';
              else if (order.status === 'listo') nextLabel = 'Confirmar Entregado';

              return (
                <article key={order.id} className="menu-card">
                  <div>
                    <div className="menu-card-top" style={{ marginBottom: '8px' }}>
                      <strong style={{ color: 'var(--amber)', fontSize: '1rem' }}>
                        {order.code}
                      </strong>
                      <span
                        className={`status-pill ${
                          order.status === 'entregado'
                            ? 'pill-completada'
                            : order.status === 'listo'
                              ? 'pill-sentada'
                              : 'pill-confirmada'
                        }`}
                      >
                        {currentStep?.label}
                      </span>
                    </div>

                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '2px' }}>
                      {table?.name || order.tableId} · {zoneLabel}
                    </div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginBottom: '10px',
                      }}
                    >
                      <Clock size={12} /> {formatOrderTime(order.createdAt)} hrs ·{' '}
                      {order.paymentMethod === 'mozo' ? 'Comanda Mozo' : 'Pagado Online'}
                    </div>

                    <div
                      style={{
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          style={{ fontSize: '0.86rem', fontWeight: 600 }}
                        >
                          {item.emoji} {item.quantity}x {item.name}
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <div className="res-notes" style={{ marginTop: '8px' }}>
                        Nota: {order.notes}
                      </div>
                    )}
                  </div>

                  {nextLabel && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '9px 12px', fontSize: '0.82rem' }}
                      onClick={() => onAdvanceOrderStatus(order.id)}
                    >
                      {order.status === 'pagado' && <Flame size={15} />}
                      {order.status === 'preparando' && <CheckCircle2 size={15} />}
                      {order.status === 'listo' && <ArrowRight size={15} />}
                      {nextLabel}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
