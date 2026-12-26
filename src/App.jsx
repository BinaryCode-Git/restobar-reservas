import { useEffect, useMemo, useState } from 'react';
import {
  Wine,
  Calendar,
  Clock,
  Users,
  ClipboardList,
  PlusCircle,
  UtensilsCrossed,
  BellRing,
  ChefHat,
} from 'lucide-react';
import {
  TABLES,
  TIME_SLOTS,
  ORDER_STATUS_STEPS,
  getTodayISO,
  generateReservationCode,
  generateOrderCode,
  createInitialReservations,
  createInitialOrders,
} from './data/mockData';
import FloorPlan from './components/FloorPlan';
import ReservationForm from './components/ReservationForm';
import ConfirmationModal from './components/ConfirmationModal';
import HostessPanel from './components/HostessPanel';
import CustomerView from './components/CustomerView';
import WaiterView from './components/WaiterView';
import KitchenView from './components/KitchenView';

const STORAGE_KEY = 'ambar_restobar_reservations_v1';
const ORDERS_STORAGE_KEY = 'ambar_restobar_orders_v1';

function loadReservations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialReservations();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : createInitialReservations();
  } catch {
    return createInitialReservations();
  }
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return createInitialOrders();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : createInitialOrders();
  } catch {
    return createInitialOrders();
  }
}

export default function App() {
  const [view, setView] = useState('booking'); // 'booking' | 'customer' | 'waiter' | 'kitchen' | 'hostess'
  const [reservations, setReservations] = useState(loadReservations);
  const [orders, setOrders] = useState(loadOrders);

  const [date, setDate] = useState(getTodayISO);
  const [time, setTime] = useState('21:00');
  const [partySize, setPartySize] = useState(2);
  const [bookingType, setBookingType] = useState('full'); // 'full' | 'seats'
  const [activeZone, setActiveZone] = useState('all');
  const [selectedTableId, setSelectedTableId] = useState(null);
  const [confirmedReservation, setConfirmedReservation] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignorar errores de cuota
    }
  }, [reservations]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignorar errores de cuota
    }
  }, [orders]);

  const tableAvailability = useMemo(() => {
    const map = {};
    TABLES.forEach((table) => {
      const activeRes = reservations.filter(
        (r) =>
          r.date === date &&
          r.time === time &&
          r.tableId === table.id &&
          (r.status === 'confirmada' || r.status === 'sentada'),
      );
      const hasFull = activeRes.some((r) => (r.bookingType || 'full') === 'full');
      const bookedSeats = hasFull
        ? table.capacity
        : activeRes.reduce((sum, r) => sum + Number(r.partySize || 0), 0);
      const freeSeats = Math.max(0, table.capacity - bookedSeats);
      const isFull = hasFull || freeSeats === 0;
      const isPartial = !hasFull && bookedSeats > 0 && freeSeats > 0;
      const canSelect =
        bookingType === 'full' ? !hasFull && bookedSeats === 0 : !hasFull && freeSeats > 0;

      map[table.id] = {
        hasFull,
        bookedSeats,
        freeSeats,
        isFull,
        isPartial,
        canSelect,
      };
    });
    return map;
  }, [reservations, date, time, bookingType]);

  const selectedTable = useMemo(() => {
    if (!selectedTableId) return null;
    const avail = tableAvailability[selectedTableId];
    if (!avail || !avail.canSelect) return null;
    return TABLES.find((t) => t.id === selectedTableId) || null;
  }, [selectedTableId, tableAvailability]);

  const activeTodayCount = useMemo(
    () =>
      reservations.filter(
        (r) =>
          r.date === date &&
          (r.status === 'confirmada' || r.status === 'sentada'),
      ).length,
    [reservations, date],
  );

  const activeOrdersCount = useMemo(
    () => orders.filter((o) => o.status !== 'entregado').length,
    [orders],
  );

  const handleCreateReservation = (formData) => {
    const newReservation = {
      id: `res-${Date.now()}`,
      code: generateReservationCode(),
      date,
      time,
      partySize,
      bookingType,
      tableId: selectedTable.id,
      ...formData,
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    };

    setReservations((prev) => [newReservation, ...prev]);
    setSelectedTableId(null);
    setConfirmedReservation(newReservation);
  };

  const handleToggleBookingType = (id) => {
    const target = reservations.find((r) => r.id === id);
    if (!target) return;
    const currentType = target.bookingType || 'full';
    const nextType = currentType === 'full' ? 'seats' : 'full';

    if (nextType === 'full') {
      const hasOtherOnSameTable = reservations.some(
        (r) =>
          r.id !== target.id &&
          r.date === target.date &&
          r.time === target.time &&
          r.tableId === target.tableId &&
          (r.status === 'confirmada' || r.status === 'sentada'),
      );
      if (hasOtherOnSameTable) {
        return false;
      }
    }

    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, bookingType: nextType } : r)),
    );
    return true;
  };

  const handleUpdateStatus = (id, status) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );
  };

  const handleDeleteReservation = (id) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetDemo = () => {
    setReservations(createInitialReservations());
    setDate(getTodayISO());
  };

  const handlePlaceOrder = (orderData) => {
    const newOrder = {
      id: `ord-${Date.now()}`,
      code: generateOrderCode(),
      ...orderData,
      status: 'pagado',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const handleAdvanceOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = ORDER_STATUS_STEPS.findIndex((s) => s.key === o.status);
        const next = ORDER_STATUS_STEPS[idx + 1];
        return next ? { ...o, status: next.key } : o;
      }),
    );
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Wine size={22} />
          </div>
          <div>
            <div className="brand-title">ÁMBAR Restobar</div>
            <div className="brand-subtitle">
              Reservas, Carta Digital & Pedidos · MVP
            </div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Modo de vista">
          <button
            type="button"
            className={`nav-tab ${view === 'booking' ? 'active' : ''}`}
            onClick={() => setView('booking')}
          >
            <PlusCircle size={16} />
            Reservar Mesa
          </button>
          <button
            type="button"
            className={`nav-tab ${view === 'customer' ? 'active' : ''}`}
            onClick={() => setView('customer')}
          >
            <UtensilsCrossed size={16} />
            Vista Cliente
            {activeOrdersCount > 0 && (
              <span className="badge-count">{activeOrdersCount}</span>
            )}
          </button>
          <button
            type="button"
            className={`nav-tab ${view === 'waiter' ? 'active' : ''}`}
            onClick={() => setView('waiter')}
          >
            <BellRing size={16} />
            Vista Mozo
          </button>
          <button
            type="button"
            className={`nav-tab ${view === 'kitchen' ? 'active' : ''}`}
            onClick={() => setView('kitchen')}
          >
            <ChefHat size={16} />
            Vista Cocina
            {activeOrdersCount > 0 && (
              <span className="badge-count">{activeOrdersCount}</span>
            )}
          </button>
          <button
            type="button"
            className={`nav-tab ${view === 'hostess' ? 'active' : ''}`}
            onClick={() => setView('hostess')}
          >
            <ClipboardList size={16} />
            Panel Hostess
            <span className="badge-count">{activeTodayCount}</span>
          </button>
        </nav>
      </header>

      {view !== 'customer' && view !== 'kitchen' && (
        <section className="filter-bar" aria-label="Filtros de fecha y turno">
          <div className="filter-group">
            <label htmlFor="filter-date" className="filter-label">
              <Calendar size={13} /> Fecha
            </label>
            <input
              id="filter-date"
              type="date"
              className="input-control"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setSelectedTableId(null);
              }}
            />
          </div>

          <div className="filter-group">
            <span className="filter-label">
              <Clock size={13} /> Turno / Horario
            </span>
            <div className="time-pills">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className={`time-pill ${time === slot ? 'active' : ''}`}
                  onClick={() => {
                    setTime(slot);
                    setSelectedTableId(null);
                  }}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-party" className="filter-label">
              <Users size={13} /> Comensales
            </label>
            <select
              id="filter-party"
              className="input-control"
              value={partySize}
              onChange={(e) => setPartySize(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'persona' : 'personas'}
                </option>
              ))}
            </select>
          </div>
        </section>
      )}

      {view === 'booking' && (
        <main className="booking-grid">
          <FloorPlan
            tables={TABLES}
            tableAvailability={tableAvailability}
            bookingType={bookingType}
            selectedTableId={selectedTable?.id || null}
            onSelectTable={setSelectedTableId}
            partySize={partySize}
            activeZone={activeZone}
            onChangeZone={setActiveZone}
          />
          <ReservationForm
            selectedTable={selectedTable}
            selectedAvailability={
              selectedTable ? tableAvailability[selectedTable.id] : null
            }
            bookingType={bookingType}
            onChangeBookingType={(nextType) => {
              setBookingType(nextType);
              setSelectedTableId(null);
            }}
            date={date}
            time={time}
            partySize={partySize}
            onSubmit={handleCreateReservation}
            onClearTable={() => setSelectedTableId(null)}
          />
        </main>
      )}

      {view === 'customer' && (
        <CustomerView
          tables={TABLES}
          orders={orders}
          onPlaceOrder={handlePlaceOrder}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
        />
      )}

      {view === 'waiter' && (
        <WaiterView
          tables={TABLES}
          reservations={reservations}
          orders={orders}
          date={date}
          time={time}
          onPlaceOrder={handlePlaceOrder}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
          onUpdateReservationStatus={handleUpdateStatus}
        />
      )}

      {view === 'kitchen' && (
        <KitchenView
          orders={orders}
          tables={TABLES}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
        />
      )}

      {view === 'hostess' && (
        <HostessPanel
          reservations={reservations}
          orders={orders}
          tables={TABLES}
          selectedDate={date}
          selectedTime={time}
          onUpdateStatus={handleUpdateStatus}
          onDeleteReservation={handleDeleteReservation}
          onToggleBookingType={handleToggleBookingType}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
          onResetDemo={handleResetDemo}
        />
      )}

      <ConfirmationModal
        reservation={confirmedReservation}
        tables={TABLES}
        onClose={() => setConfirmedReservation(null)}
      />
    </div>
  );
}
