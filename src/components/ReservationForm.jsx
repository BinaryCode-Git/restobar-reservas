import { useState } from 'react';
import { CalendarCheck, MapPin, Sparkles, Armchair, Lock } from 'lucide-react';
import { OCCASIONS, ZONES } from '../data/mockData';

export default function ReservationForm({
  selectedTable,
  selectedAvailability,
  bookingType,
  onChangeBookingType,
  date,
  time,
  partySize,
  onSubmit,
  onClearTable,
}) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const zoneLabel = selectedTable
    ? ZONES.find((z) => z.id === selectedTable.zone)?.label
    : '';

  const maxSeats = selectedAvailability
    ? selectedAvailability.freeSeats
    : selectedTable?.capacity || 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedTable) {
      setError('Por favor selecciona una mesa disponible en el mapa.');
      return;
    }
    if (bookingType === 'seats' && partySize > maxSeats) {
      setError(
        `Solo quedan ${maxSeats} asientos libres en esta mesa para este turno.`,
      );
      return;
    }
    if (!customerName.trim()) {
      setError('Ingresa el nombre del titular de la reserva.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('Ingresa un número de teléfono o WhatsApp válido.');
      return;
    }

    setError('');
    onSubmit({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      occasion,
      notes: notes.trim(),
    });

    setCustomerName('');
    setPhone('');
    setEmail('');
    setOccasion(OCCASIONS[0]);
    setNotes('');
  };

  return (
    <aside className="panel-card">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Detalles de tu Reserva</h2>
          <p className="panel-subtitle">
            {date} · {time} hrs · {partySize}{' '}
            {partySize === 1 ? 'persona' : 'personas'}
          </p>
        </div>
      </div>

      {/* Selector de modalidad: Reserva Total vs Por Asientos */}
      <div style={{ marginBottom: '16px' }}>
        <span className="filter-label" style={{ marginBottom: '8px' }}>
          Modalidad de reserva
        </span>
        <div className="booking-mode-grid">
          <button
            type="button"
            className={`payment-option ${bookingType === 'full' ? 'active' : ''}`}
            onClick={() => onChangeBookingType('full')}
          >
            <Lock size={15} />
            <div>
              <div className="pm-title">Reserva Total</div>
              <div className="pm-hint">Mesa completa exclusiva</div>
            </div>
          </button>

          <button
            type="button"
            className={`payment-option ${bookingType === 'seats' ? 'active' : ''}`}
            onClick={() => onChangeBookingType('seats')}
          >
            <Armchair size={15} />
            <div>
              <div className="pm-title">Por Asientos</div>
              <div className="pm-hint">Solo {partySize} lugares</div>
            </div>
          </button>
        </div>
      </div>

      {selectedTable ? (
        <div className="selected-banner">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
              {selectedTable.name} ({maxSeats}/{selectedTable.capacity} libres)
            </div>
            <div
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <MapPin size={12} /> {zoneLabel} ·{' '}
              {bookingType === 'full' ? 'Mesa Total' : `${partySize} asientos`}
            </div>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={onClearTable}
          >
            Cambiar
          </button>
        </div>
      ) : (
        <div className="empty-selection">
          {bookingType === 'full'
            ? 'Haz clic en una mesa completamente libre del plano.'
            : 'Haz clic en una mesa con asientos disponibles (verde o azul).'}
        </div>
      )}

      {selectedTable && partySize > maxSeats && (
        <div className="form-error" style={{ marginBottom: '14px' }}>
          Aviso: hay {maxSeats} asientos libres en esta mesa y seleccionaste{' '}
          {partySize} personas.
        </div>
      )}

      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="res-name">Nombre completo *</label>
          <input
            id="res-name"
            type="text"
            className="input-control"
            placeholder="Ej. Valeria Rojas"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-phone">WhatsApp / Teléfono *</label>
          <input
            id="res-phone"
            type="tel"
            className="input-control"
            placeholder="Ej. +51 987 654 321"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-email">Correo electrónico (opcional)</label>
          <input
            id="res-email"
            type="email"
            className="input-control"
            placeholder="valeria@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-occasion">
            <Sparkles size={12} style={{ verticalAlign: '-1px' }} /> Ocasión
          </label>
          <select
            id="res-occasion"
            className="input-control"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            {OCCASIONS.map((occ) => (
              <option key={occ} value={occ}>
                {occ}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="res-notes">Notas o preferencias</label>
          <textarea
            id="res-notes"
            rows={2}
            className="input-control"
            placeholder="Alergias, cumpleaños, mesa cerca del DJ..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && <div className="form-error">{error}</div>}

        <button
          type="submit"
          className="btn-primary"
          disabled={!selectedTable}
        >
          <CalendarCheck size={18} />
          Confirmar{' '}
          {bookingType === 'full' ? 'Reserva Total' : 'Reserva por Asientos'}
        </button>
      </form>
    </aside>
  );
}
