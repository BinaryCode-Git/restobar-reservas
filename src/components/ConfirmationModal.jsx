import { useState } from 'react';
import { CheckCircle2, Copy, Check } from 'lucide-react';
import { ZONES } from '../data/mockData';

export default function ConfirmationModal({ reservation, tables, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!reservation) return null;

  const table = tables.find((t) => t.id === reservation.tableId);
  const zoneLabel = ZONES.find((z) => z.id === table?.zone)?.label || '';

  const handleCopy = async () => {
    const summary = `Reserva ÁMBAR Restobar\nCódigo: ${reservation.code}\nNombre: ${reservation.customerName}\nFecha: ${reservation.date} a las ${reservation.time}\nPersonas: ${reservation.partySize}\nMesa: ${table?.name} (${zoneLabel})`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignorar si el navegador bloquea el portapapeles
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '8px',
          }}
        >
          <CheckCircle2 size={26} color="var(--emerald)" />
          <h2 className="panel-title">¡Reserva Confirmada!</h2>
        </div>
        <p className="panel-subtitle">
          Presenta este código al llegar a recepción. Tolerancia de espera: 15
          minutos.
        </p>

        <div className="ticket-box">
          <div className="ticket-row">
            <span>Código</span>
            <strong style={{ color: 'var(--amber)' }}>{reservation.code}</strong>
          </div>
          <div className="ticket-row">
            <span>Titular</span>
            <strong>{reservation.customerName}</strong>
          </div>
          <div className="ticket-row">
            <span>Fecha y hora</span>
            <strong>
              {reservation.date} · {reservation.time} hrs
            </strong>
          </div>
          <div className="ticket-row">
            <span>Mesa asignada</span>
            <strong>
              {table?.name} · {zoneLabel}
            </strong>
          </div>
          <div className="ticket-row">
            <span>Comensales</span>
            <strong>{reservation.partySize} personas</strong>
          </div>
          <div className="ticket-row">
            <span>Modalidad</span>
            <strong>
              {reservation.bookingType === 'seats'
                ? 'Por Asientos (compartida)'
                : 'Reserva Total (exclusiva)'}
            </strong>
          </div>
          <div className="ticket-row">
            <span>Ocasión</span>
            <strong>{reservation.occasion}</strong>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ flex: 1 }}
            onClick={handleCopy}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copiado' : 'Copiar ticket'}
          </button>
          <button
            type="button"
            className="btn-primary"
            style={{ flex: 1 }}
            onClick={onClose}
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
}
