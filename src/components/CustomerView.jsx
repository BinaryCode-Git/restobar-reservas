import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  ShoppingBag,
  CreditCard,
  QrCode,
  Smartphone,
  Clock,
  CheckCircle2,
  ChefHat,
  Sparkles,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  ORDER_STATUS_STEPS,
  PAYMENT_METHODS,
} from '../data/mockData';

export default function CustomerView({
  tables,
  orders,
  onPlaceOrder,
  onAdvanceOrderStatus,
}) {
  const [selectedTableId, setSelectedTableId] = useState(tables[1]?.id || 'M2');
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]); // [{ item, quantity }]
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardLast4, setCardLast4] = useState('4242');
  const [yapePhone, setYapePhone] = useState('987 654 321');
  const [isPaying, setIsPaying] = useState(false);
  const [justPaidOrder, setJustPaidOrder] = useState(null);

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCat =
        activeCategory === 'all' || item.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const getQty = (itemId) =>
    cart.find((c) => c.item.id === itemId)?.quantity || 0;

  const updateCart = (item, delta) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (!existing && delta > 0) {
        return [...prev, { item, quantity: 1 }];
      }
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((c) => c.item.id !== item.id);
      }
      return prev.map((c) =>
        c.item.id === item.id ? { ...c, quantity: nextQty } : c,
      );
    });
  };

  const subtotal = cart.reduce(
    (sum, c) => sum + c.item.price * c.quantity,
    0,
  );
  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0 || isPaying) return;

    setIsPaying(true);
    setTimeout(() => {
      const created = onPlaceOrder({
        tableId: selectedTableId,
        items: cart.map((c) => ({
          id: c.item.id,
          name: c.item.name,
          price: c.item.price,
          quantity: c.quantity,
          emoji: c.item.emoji,
        })),
        total: subtotal,
        notes: orderNotes.trim(),
        paymentMethod,
      });

      setCart([]);
      setOrderNotes('');
      setIsPaying(false);
      setJustPaidOrder(created);
    }, 550);
  };

  const tableOrders = orders.filter((o) => o.tableId === selectedTableId);

  return (
    <div className="customer-layout">
      {/* Barra de mesa activa */}
      <section className="customer-table-bar panel-card">
        <div className="customer-table-info">
          <span className="pill-live">● Carta Digital Activa</span>
          <div>
            <h2 className="panel-title">Pide y paga desde tu mesa</h2>
            <p className="panel-subtitle">
              Explora la carta, realiza tu pago al instante y sigue el estado de
              tu pedido en cocina/barra.
            </p>
          </div>
        </div>

        <div className="customer-table-select">
          <label htmlFor="client-table-select" className="filter-label">
            Tu mesa actual
          </label>
          <select
            id="client-table-select"
            className="input-control"
            value={selectedTableId}
            onChange={(e) => setSelectedTableId(e.target.value)}
          >
            {tables.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.areaLabel})
              </option>
            ))}
          </select>
        </div>
      </section>

      <div className="customer-grid">
        {/* COLUMNA IZQUIERDA: CARTA INTERACTIVA */}
        <section className="panel-card">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Carta Interactiva</h3>
              <p className="panel-subtitle">
                {filteredMenu.length} opciones disponibles ahora
              </p>
            </div>
            <div className="search-box" style={{ maxWidth: '260px' }}>
              <Search size={15} />
              <input
                type="text"
                className="input-control"
                placeholder="Buscar trago, burger, vegano..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="zone-tabs">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`zone-tab ${
                  activeCategory === cat.id ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredMenu.map((item) => {
              const qty = getQty(item.id);
              return (
                <article
                  key={item.id}
                  className={`menu-card ${qty > 0 ? 'in-cart' : ''}`}
                >
                  <div className="menu-card-top">
                    <span className="menu-emoji">{item.emoji}</span>
                    <span className="menu-badge">{item.badge}</span>
                  </div>

                  <div className="menu-body">
                    <h4>{item.name}</h4>
                    <p className="menu-desc">{item.description}</p>
                    <div className="table-tags">
                      <span className="table-tag">
                        <Clock size={10} style={{ verticalAlign: '-1px' }} />{' '}
                        {item.prepMinutes} min
                      </span>
                      {item.tags.map((tag) => (
                        <span key={tag} className="table-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="menu-footer">
                    <span className="menu-price">S/ {item.price.toFixed(2)}</span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        className="btn-add-menu"
                        onClick={() => updateCart(item, 1)}
                      >
                        <Plus size={15} /> Agregar
                      </button>
                    ) : (
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateCart(item, -1)}
                          aria-label={`Quitar ${item.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCart(item, 1)}
                          aria-label={`Agregar más ${item.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* COLUMNA DERECHA: CARRITO + PAGO + SEGUIMIENTO */}
        <aside className="customer-sidebar">
          {/* Carrito & Pago */}
          <div className="panel-card">
            <div className="panel-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={18} color="var(--amber)" />
                <h3 className="panel-title">Tu Pedido ({totalItems})</h3>
              </div>
              {cart.length > 0 && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setCart([])}
                >
                  <Trash2 size={13} /> Vaciar
                </button>
              )}
            </div>

            {justPaidOrder && cart.length === 0 && (
              <div className="paid-banner">
                <CheckCircle2 size={18} color="var(--emerald)" />
                <div>
                  <strong>¡Pago recibido! Pedido {justPaidOrder.code}</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Ya fue enviado a barra/cocina. Revisa su estado abajo.
                  </div>
                </div>
              </div>
            )}

            {cart.length === 0 ? (
              <div className="empty-selection" style={{ marginBottom: 0 }}>
                Agrega cócteles o platos de la carta para iniciar tu pedido y
                pagar al instante.
              </div>
            ) : (
              <form className="form-stack" onSubmit={handleCheckout}>
                <div className="cart-items">
                  {cart.map(({ item, quantity }) => (
                    <div key={item.id} className="cart-row">
                      <div>
                        <div className="cart-item-name">
                          {item.emoji} {item.name}
                        </div>
                        <div className="cart-item-sub">
                          S/ {item.price.toFixed(2)} c/u
                        </div>
                      </div>
                      <div className="cart-row-right">
                        <div className="qty-stepper compact">
                          <button
                            type="button"
                            onClick={() => updateCart(item, -1)}
                          >
                            <Minus size={12} />
                          </button>
                          <span>{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCart(item, 1)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="cart-line-total">
                          S/ {(item.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="form-field">
                  <label htmlFor="order-notes">Notas para cocina / barra</label>
                  <input
                    id="order-notes"
                    type="text"
                    className="input-control"
                    placeholder="Ej. Sin hielo, término medio, sin cebolla..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                  />
                </div>

                <div className="payment-section">
                  <div className="filter-label" style={{ marginBottom: '8px' }}>
                    <Sparkles size={12} /> Método de pago inmediato
                  </div>
                  <div className="payment-methods">
                    {PAYMENT_METHODS.map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        className={`payment-option ${
                          paymentMethod === pm.id ? 'active' : ''
                        }`}
                        onClick={() => setPaymentMethod(pm.id)}
                      >
                        {pm.id === 'card' && <CreditCard size={16} />}
                        {pm.id === 'yape' && <QrCode size={16} />}
                        {pm.id === 'wallet' && <Smartphone size={16} />}
                        <div>
                          <div className="pm-title">{pm.label}</div>
                          <div className="pm-hint">{pm.hint}</div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="payment-box">
                      <label htmlFor="card-last4">
                        Tarjeta terminada en (simulado)
                      </label>
                      <input
                        id="card-last4"
                        type="text"
                        maxLength={4}
                        className="input-control"
                        value={cardLast4}
                        onChange={(e) => setCardLast4(e.target.value)}
                      />
                    </div>
                  )}

                  {paymentMethod === 'yape' && (
                    <div className="payment-box yape-box">
                      <div className="qr-sim">
                        <QrCode size={36} color="var(--amber)" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                          Escanea o confirma tu número
                        </div>
                        <input
                          type="text"
                          className="input-control"
                          style={{ marginTop: '6px' }}
                          value={yapePhone}
                          onChange={(e) => setYapePhone(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="checkout-total">
                  <span>Total a pagar (incl. IGV)</span>
                  <strong>S/ {subtotal.toFixed(2)}</strong>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={isPaying}
                >
                  {isPaying
                    ? 'Procesando pago...'
                    : `Pagar S/ ${subtotal.toFixed(2)} y Enviar Pedido`}
                </button>
              </form>
            )}
          </div>

          {/* Estado del pedido en tiempo real */}
          <div className="panel-card">
            <div className="panel-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChefHat size={18} color="var(--emerald)" />
                <h3 className="panel-title">Estado de tus Pedidos</h3>
              </div>
              <span className="table-cap">{tableOrders.length}</span>
            </div>

            {tableOrders.length === 0 ? (
              <p className="panel-subtitle">
                Aún no tienes pedidos activos en esta mesa.
              </p>
            ) : (
              <div className="orders-tracker-list">
                {tableOrders.map((order) => {
                  const stepIdx = ORDER_STATUS_STEPS.findIndex(
                    (s) => s.key === order.status,
                  );
                  const canAdvance = stepIdx < ORDER_STATUS_STEPS.length - 1;

                  return (
                    <div key={order.id} className="order-tracker-card">
                      <div className="order-tracker-head">
                        <div>
                          <strong style={{ color: 'var(--amber)' }}>
                            {order.code}
                          </strong>
                          <span className="order-paid-tag">Pagado</span>
                        </div>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                          S/ {order.total.toFixed(2)}
                        </span>
                      </div>

                      <div className="order-items-summary">
                        {order.items
                          .map((it) => `${it.quantity}x ${it.name}`)
                          .join(' · ')}
                      </div>

                      <div className="stepper">
                        {ORDER_STATUS_STEPS.map((step, idx) => {
                          const done = idx <= stepIdx;
                          const current = idx === stepIdx;
                          return (
                            <div
                              key={step.key}
                              className={`step-item ${done ? 'done' : ''} ${
                                current ? 'current' : ''
                              }`}
                            >
                              <div className="step-dot" />
                              <span>{step.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      {canAdvance && (
                        <button
                          type="button"
                          className="btn-secondary"
                          style={{ width: '100%', marginTop: '10px', fontSize: '0.78rem' }}
                          onClick={() => onAdvanceOrderStatus(order.id)}
                        >
                          Simular avance de cocina <ArrowRight size={13} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
