import { useState } from 'react';
import { Search, RotateCcw, Users, Phone, MapPin, ChefHat, ArrowRight } from 'lucide-react';
import { ORDER_STATUS_STEPS, STATUS_LABELS, ZONES } from '../data/mockData';

export default function HostessPanel({
  reservations,
  orders = [],
  tables,
  selectedDate,
  selectedTime,
  onUpdateStatus,
  onDeleteReservation,
  onToggleBookingType,
  onAdvanceOrderStatus,
  onResetDemo,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const dayReservations = reservations.filter((r) => r.date === selectedDate);
  const activeDayReservations = dayReservations.filter(
    (r) => r.status !== 'cancelada',
  );
  const totalGuests = activeDayReservations.reduce(
    (acc, r) => acc + Number(r.partySize || 0),
    0,
  );

  const occupiedInSlot = dayReservations.filter(
    (r) =>
      r.time === selectedTime &&
      (r.status === 'confirmada' || r.status === 'sentada'),
  ).length;

  const freeTablesInSlot = Math.max(0, tables.length - occupiedInSlot);
  const occupancyPct = Math.round((occupiedInSlot / tables.length) * 100);

  const filtered = dayReservations
    .filter((r) => statusFilter === 'all' || r.status === statusFilter)
    .filter((r) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        r.customerName.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <section>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Reservas activas ({selectedDate})</div>
          <div className="kpi-value">{activeDayReservations.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Comensales esperados</div>
          <div className="kpi-value">{totalGuests}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Mesas libres ({selectedTime})</div>
          <div className="kpi-value" style={{ color: 'var(--emerald)' }}>
            {freeTablesInSlot} / {tables.length}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Ocupación turno {selectedTime}</div>
          <div className="kpi-value" style={{ color: 'var(--amber)' }}>
            {occupancyPct}%
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="hostess-toolbar">
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              className="input-control"
              placeholder="Buscar por nombre, código o teléfono..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <select
              className="input-control"
              style={{ width: 'auto' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Todos los estados</option>
              <option value="confirmada">Confirmada</option>
              <option value="sentada">En Mesa</option>
              <option value="completada">Completada</option>
              <option value="cancelada">Cancelada</option>
            </select>

            <button
              type="button"
              className="btn-secondary"
              onClick={onResetDemo}
              title="Restaurar reservas de ejemplo"
            >
              <RotateCcw size={14} /> Restaurar demo
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-selection" style={{ marginBottom: 0 }}>
            No hay reservas registradas para {selectedDate} con los filtros
            actuales.
          </div>
        ) : (
          <div className="reservations-list">
            {filtered.map((res) => {
              const table = tables.find((t) => t.id === res.tableId);
              const zoneLabel =
                ZONES.find((z) => z.id === table?.zone)?.label || '';

              return (
                <div key={res.id} className="reservation-row">
                  <div className="res-time-badge">
                    <div className="res-time">{res.time}</div>
                    <div className="res-code">{res.code}</div>
                  </div>

                  <div className="res-customer">
                    <h4>{res.customerName}</h4>
                    <div className="res-meta">
                      <span>
                        <Users size={12} style={{ verticalAlign: '-1px' }} />{' '}
                        {res.partySize} pers.
                      </span>
                      <span>
                        <MapPin size={12} style={{ verticalAlign: '-1px' }} />{' '}
                        {table?.name} ({zoneLabel})
                      </span>
                      <span>
                        <Phone size={12} style={{ verticalAlign: '-1px' }} />{' '}
                        {res.phone}
                      </span>
                      <span>· {res.occasion}</span>
                      <span>
                        ·{' '}
                        {res.bookingType === 'seats'
                          ? 'Por Asientos'
                          : 'Reserva Total'}
                      </span>
                    </div>
                    {res.notes && (
                      <div className="res-notes">Nota: {res.notes}</div>
                    )}
                  </div>

                  <div>
                    <span className={`status-pill pill-${res.status}`}>
                      {STATUS_LABELS[res.status]}
                    </span>
                  </div>

                  <div className="res-actions">
                    {(res.status === 'confirmada' ||
                      res.status === 'sentada') && (
                      <button
                        type="button"
                        className="action-btn"
                        onClick={() => onToggleBookingType?.(res.id)}
                        title="Alternar entre Reserva Total y Por Asientos"
                      >
                        {res.bookingType === 'seats'
                          ? 'Hacer Mesa Total'
                          : 'Hacer Por Asientos'}
                      </button>
                    )}
                    {res.status === 'confirmada' && (
                      <button
                        type="button"
                        className="action-btn seat"
                        onClick={() => onUpdateStatus(res.id, 'sentada')}
                      >
                        Sentar
                      </button>
                    )}
                    {(res.status === 'confirmada' ||
                      res.status === 'sentada') && (
                      <>
                        <button
                          type="button"
                          className="action-btn complete"
                          onClick={() => onUpdateStatus(res.id, 'completada')}
                        >
                          Completar
                        </button>
                        <button
                          type="button"
                          className="action-btn cancel"
                          onClick={() => onUpdateStatus(res.id, 'cancelada')}
                        >
                          Cancelar
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      className="action-btn"
                      onClick={() => onDeleteReservation(res.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pedidos pagados desde Vista Cliente */}
      <div className="panel-card" style={{ marginTop: '20px' }}>
        <div className="panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ChefHat size={18} color="var(--amber)" />
            <div>
              <h3 className="panel-title">Pedidos en Barra / Cocina</h3>
              <p className="panel-subtitle">
                Pedidos pagados desde la carta digital del cliente
              </p>
            </div>
          </div>
          <span className="table-cap">{orders.length} pedidos</span>
        </div>

        {orders.length === 0 ? (
          <div className="empty-selection" style={{ marginBottom: 0 }}>
            Aún no hay pedidos realizados desde la Vista Cliente.
          </div>
        ) : (
          <div className="reservations-list">
            {orders.map((order) => {
              const table = tables.find((t) => t.id === order.tableId);
              const stepIdx = ORDER_STATUS_STEPS.findIndex(
                (s) => s.key === order.status,
              );
              const currentStep = ORDER_STATUS_STEPS[stepIdx];
              const nextStep = ORDER_STATUS_STEPS[stepIdx + 1];

              return (
                <div key={order.id} className="reservation-row">
                  <div className="res-time-badge">
                    <div className="res-time">{table?.name || order.tableId}</div>
                    <div className="res-code">{order.code}</div>
                  </div>

                  <div className="res-customer">
                    <h4>
                      {order.items
                        .map((i) => `${i.quantity}x ${i.name}`)
                        .join(' · ')}
                    </h4>
                    <div className="res-meta">
                      <span>Total pagado: S/ {order.total.toFixed(2)}</span>
                      <span>· Método: {order.paymentMethod.toUpperCase()}</span>
                    </div>
                    {order.notes && (
                      <div className="res-notes">Nota: {order.notes}</div>
                    )}
                  </div>

                  <div>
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

                  <div className="res-actions">
                    {nextStep && (
                      <button
                        type="button"
                        className="action-btn seat"
                        onClick={() => onAdvanceOrderStatus(order.id)}
                      >
                        Pasar a {nextStep.label}{' '}
                        <ArrowRight size={12} style={{ verticalAlign: '-1px' }} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
