import { useMemo, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Plus,
  Minus,
  Send,
  Users,
  Utensils,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, ZONES } from '../data/mockData';

export default function WaiterView({
  tables,
  reservations,
  orders,
  date,
  time,
  onPlaceOrder,
  onAdvanceOrderStatus,
  onUpdateReservationStatus,
}) {
  const [activeTableId, setActiveTableId] = useState('M2');
  const [category, setCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [notes, setNotes] = useState('');
  const [sentFeedback, setSentFeedback] = useState('');

  const readyOrders = useMemo(
    () => orders.filter((o) => o.status === 'listo'),
    [orders],
  );

  const activeTable = tables.find((t) => t.id === activeTableId) || tables[0];

  const tableReservations = useMemo(
    () =>
      reservations.filter(
        (r) =>
          r.date === date &&
          r.time === time &&
          r.tableId === activeTableId &&
          (r.status === 'confirmada' || r.status === 'sentada'),
      ),
    [reservations, date, time, activeTableId],
  );

  const tableOrders = useMemo(
    () => orders.filter((o) => o.tableId === activeTableId),
    [orders, activeTableId],
  );

  const filteredMenu = useMemo(
    () =>
      MENU_ITEMS.filter(
        (item) => category === 'all' || item.category === category,
      ),
    [category],
  );

  const getQty = (id) => cart.find((c) => c.item.id === id)?.quantity || 0;

  const updateCart = (item, delta) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (!existing && delta > 0) return [...prev, { item, quantity: 1 }];
      if (!existing) return prev;
      const next = existing.quantity + delta;
      if (next <= 0) return prev.filter((c) => c.item.id !== item.id);
      return prev.map((c) =>
        c.item.id === item.id ? { ...c, quantity: next } : c,
      );
    });
  };

  const cartTotal = cart.reduce((s, c) => s + c.item.price * c.quantity, 0);

  const handleSendOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const created = onPlaceOrder({
      tableId: activeTableId,
      items: cart.map((c) => ({
        id: c.item.id,
        name: c.item.name,
        price: c.item.price,
        quantity: c.quantity,
        emoji: c.item.emoji,
      })),
      total: cartTotal,
      notes: notes.trim(),
      paymentMethod: 'mozo',
    });

    setCart([]);
    setNotes('');
    setSentFeedback(`Comanda ${created.code} enviada a Cocina/Barra`);
    setTimeout(() => setSentFeedback(''), 3000);
  };

  return (
    <div className="customer-layout">
      {/* Alerta de platos listos para recoger */}
      {readyOrders.length > 0 && (
        <section className="panel-card" style={{ borderColor: 'var(--emerald-border)', background: 'rgba(16, 185, 129, 0.08)' }}>
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BellRing size={18} color="var(--emerald)" />
              <h2 className="panel-title">Pedidos Listos para Servir ({readyOrders.length})</h2>
            </div>
          </div>
          <div className="reservations-list">
            {readyOrders.map((ord) => {
              const t = tables.find((tb) => tb.id === ord.tableId);
              return (
                <div key={ord.id} className="reservation-row">
                  <div className="res-time-badge">
                    <div className="res-time">{t?.name || ord.tableId}</div>
                    <div className="res-code">{ord.code}</div>
                  </div>
                  <div className="res-customer">
                    <h4>{ord.items.map((i) => `${i.quantity}x ${i.name}`).join(' · ')}</h4>
                    {ord.notes && <div className="res-notes">Nota: {ord.notes}</div>}
                  </div>
                  <div>
                    <span className="status-pill pill-sentada">Listo en pase</span>
                  </div>
                  <div className="res-actions">
                    <button
                      type="button"
                      className="action-btn complete"
                      onClick={() => onAdvanceOrderStatus(ord.id)}
                    >
                      <CheckCircle2 size={13} style={{ verticalAlign: '-2px' }} /> Entregar en Mesa
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="booking-grid">
        {/* Mesas del Mozo + Toma rápida de comanda */}
        <section className="panel-card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Mesas en Servicio ({date} · {time})</h2>
              <p className="panel-subtitle">Selecciona una mesa para gestionar clientes o tomar comanda</p>
            </div>
          </div>

          <div className="tables-grid" style={{ marginBottom: '20px' }}>
            {tables.map((t) => {
              const resCount = reservations.filter(
                (r) =>
                  r.date === date &&
                  r.time === time &&
                  r.tableId === t.id &&
                  (r.status === 'confirmada' || r.status === 'sentada'),
              ).length;
              const ordCount = orders.filter(
                (o) => o.tableId === t.id && o.status !== 'entregado',
              ).length;
              const isSelected = t.id === activeTableId;

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTableId(t.id)}
                  className={`table-card ${isSelected ? 'selected' : resCount > 0 ? '' : 'too-small'}`}
                >
                  <div className="table-top">
                    <span className="table-name">{t.name}</span>
                    <span className="table-cap">
                      <Users size={11} /> {t.capacity}
                    </span>
                  </div>
                  <div className="table-status-text">
                    {resCount > 0 ? (
                      <span className="status-selected">{resCount} reserva(s)</span>
                    ) : (
                      <span className="status-small">Sin reserva</span>
                    )}
                  </div>
                  {ordCount > 0 && (
                    <span className="table-tag" style={{ color: 'var(--emerald)' }}>
                      {ordCount} pedido(s) activo(s)
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Carta rápida del Mozo */}
          <div className="panel-header" style={{ paddingTop: '14px', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Utensils size={16} color="var(--amber)" />
              <h3 className="panel-title">Comanda rápida · {activeTable?.name}</h3>
            </div>
          </div>

          <div className="zone-tabs">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`zone-tab ${category === cat.id ? 'active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredMenu.map((item) => {
              const qty = getQty(item.id);
              return (
                <div key={item.id} className={`menu-card ${qty > 0 ? 'in-cart' : ''}`}>
                  <div className="menu-body">
                    <div className="menu-card-top" style={{ marginBottom: '6px' }}>
                      <span className="menu-emoji">{item.emoji}</span>
                      <span className="menu-price">S/ {item.price}</span>
                    </div>
                    <h4>{item.name}</h4>
                  </div>
                  <div className="menu-footer">
                    <span className="table-tag">{item.prepMinutes} min</span>
                    {qty === 0 ? (
                      <button
                        type="button"
                        className="btn-add-menu"
                        onClick={() => updateCart(item, 1)}
                      >
                        <Plus size={14} /> Agregar
                      </button>
                    ) : (
                      <div className="qty-stepper">
                        <button type="button" onClick={() => updateCart(item, -1)}>
                          <Minus size={12} />
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => updateCart(item, 1)}>
                          <Plus size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Panel derecho: Detalle de Mesa + Envío de Comanda */}
        <aside className="customer-sidebar">
          <div className="panel-card">
            <div className="panel-header">
              <div>
                <h3 className="panel-title">{activeTable?.name}</h3>
                <p className="panel-subtitle">
                  {ZONES.find((z) => z.id === activeTable?.zone)?.label} · Capacidad {activeTable?.capacity}p
                </p>
              </div>
            </div>

            {tableReservations.length === 0 ? (
              <p className="panel-subtitle" style={{ marginBottom: '12px' }}>
                Mesa sin reserva en este turno (disponible para walk-in).
              </p>
            ) : (
              <div className="orders-tracker-list" style={{ marginBottom: '14px' }}>
                {tableReservations.map((r) => (
                  <div key={r.id} className="order-tracker-card">
                    <div className="order-tracker-head">
                      <strong>{r.customerName}</strong>
                      <span className={`status-pill pill-${r.status}`}>{r.status}</span>
                    </div>
                    <div className="order-items-summary">
                      {r.code} · {r.partySize} pers. · {r.bookingType === 'seats' ? 'Por Asientos' : 'Reserva Total'}
                    </div>
                    {r.status === 'confirmada' && (
                      <button
                        type="button"
                        className="action-btn seat"
                        onClick={() => onUpdateReservationStatus(r.id, 'sentada')}
                      >
                        Sentar en mesa
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            <form className="form-stack" onSubmit={handleSendOrder}>
              <div className="filter-label">Nueva Comanda ({cart.length} ítems)</div>
              {cart.length === 0 ? (
                <div className="empty-selection" style={{ marginBottom: 0 }}>
                  Agrega platos o tragos desde la carta rápida.
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(({ item, quantity }) => (
                      <div key={item.id} className="cart-row">
                        <span className="cart-item-name">
                          {quantity}x {item.name}
                        </span>
                        <span className="cart-line-total">
                          S/ {(item.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <input
                    type="text"
                    className="input-control"
                    placeholder="Notas para cocina/barra..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />

                  <div className="checkout-total">
                    <span>Total comanda</span>
                    <strong>S/ {cartTotal.toFixed(2)}</strong>
                  </div>

                  <button type="submit" className="btn-primary">
                    <Send size={16} /> Enviar a Cocina / Barra
                  </button>
                </>
              )}

              {sentFeedback && (
                <div className="paid-banner" style={{ marginBottom: 0 }}>
                  <CheckCircle2 size={16} color="var(--emerald)" />
                  <span>{sentFeedback}</span>
                </div>
              )}
            </form>
          </div>

          {/* Pedidos activos de esta mesa */}
          <div className="panel-card">
            <h3 className="panel-title" style={{ marginBottom: '10px' }}>
              Historial de Pedidos ({activeTable?.name})
            </h3>
            {tableOrders.length === 0 ? (
              <p className="panel-subtitle">No hay pedidos en esta mesa.</p>
            ) : (
              <div className="orders-tracker-list">
                {tableOrders.map((o) => (
                  <div key={o.id} className="order-tracker-card">
                    <div className="order-tracker-head">
                      <strong style={{ color: 'var(--amber)' }}>{o.code}</strong>
                      <span className="status-pill pill-confirmada">{o.status}</span>
                    </div>
                    <div className="order-items-summary">
                      {o.items.map((i) => `${i.quantity}x ${i.name}`).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
