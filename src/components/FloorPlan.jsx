import { ZONES } from '../data/mockData';

// Coordenadas y forma arquitectónica cenital para 16 mesas de RestobarReservas
const TABLE_LAYOUT = {
  // Salón Principal — Fila 1 (frente al escenario)
  M1: { x: 205, y: 155, shape: 'round' },
  M2: { x: 335, y: 155, shape: 'square' },
  M3: { x: 475, y: 155, shape: 'square' },
  // Salón Principal — Fila 2 (centro)
  M4: { x: 215, y: 275, shape: 'round' },
  M5: { x: 345, y: 275, shape: 'round' },
  M6: { x: 480, y: 275, shape: 'rect6' },
  // Salón Principal — Fila 3 (sur)
  M7: { x: 265, y: 395, shape: 'square' },
  M8: { x: 425, y: 395, shape: 'square' },

  // Barra (ala derecha) & Booths (ala izquierda inferior)
  B1: { x: 585, y: 195, shape: 'stool' },
  B2: { x: 585, y: 290, shape: 'stool' },
  B3: { x: 78, y: 295, shape: 'booth' },
  B4: { x: 78, y: 390, shape: 'booth' },

  // Terraza Exterior (deck inferior)
  T1: { x: 115, y: 555, shape: 'round' },
  T2: { x: 265, y: 555, shape: 'round' },
  T3: { x: 425, y: 555, shape: 'rect6' },
  T4: { x: 605, y: 555, shape: 'booth' },
};

function renderPlanter(x, y, w, h) {
  const leaves = [];
  for (let px = x + 12; px < x + w - 8; px += 20) {
    leaves.push(
      <g key={px}>
        <circle
          cx={px}
          cy={y + h / 2}
          r="7"
          fill="#4d5d4e"
          stroke="#2f3b30"
          strokeWidth="1"
        />
        <circle cx={px + 4} cy={y + h / 2 - 2} r="4" fill="#607261" />
      </g>,
    );
  }
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        fill="#7d7468"
        stroke="#222"
        strokeWidth="1.5"
      />
      {leaves}
    </g>
  );
}

export default function FloorPlan({
  tables,
  tableAvailability,
  bookingType,
  selectedTableId,
  onSelectTable,
  partySize,
  activeZone,
  onChangeZone,
}) {
  const renderTableSVG = (table) => {
    const pos = TABLE_LAYOUT[table.id];
    if (!pos) return null;

    const avail = tableAvailability[table.id] || {
      bookedSeats: 0,
      freeSeats: table.capacity,
      isFull: false,
      isPartial: false,
      canSelect: true,
    };

    const isSelected = selectedTableId === table.id;
    const isBlockedByMode = !avail.canSelect;
    const isTooSmall =
      avail.canSelect &&
      (bookingType === 'seats'
        ? avail.freeSeats < partySize
        : table.capacity < partySize);
    const isDimmed = activeZone !== 'all' && table.zone !== activeZone;

    let badgeFill = '#0f766e';
    let badgeStroke = '#5eead4';
    if (avail.isFull) {
      badgeFill = '#c53030';
      badgeStroke = '#fc8181';
    } else if (isSelected) {
      badgeFill = '#d97706';
      badgeStroke = '#fcd34d';
    } else if (avail.isPartial) {
      badgeFill = '#0284c7';
      badgeStroke = '#7dd3fc';
    } else if (isTooSmall) {
      badgeFill = '#3b424c';
      badgeStroke = '#64748b';
    }

    const chairFill = (seatIndex) =>
      seatIndex < avail.bookedSeats ? '#c53030' : '#9c9387';

    const { x: cx, y: cy, shape } = pos;

    let furniture = null;
    if (shape === 'round') {
      furniture = (
        <>
          {table.capacity <= 2 ? (
            <>
              <circle cx={cx - 34} cy={cy} r="10" fill={chairFill(0)} stroke="#222" strokeWidth="1.4" />
              <circle cx={cx + 34} cy={cy} r="10" fill={chairFill(1)} stroke="#222" strokeWidth="1.4" />
            </>
          ) : (
            <>
              <circle cx={cx - 24} cy={cy - 24} r="10" fill={chairFill(0)} stroke="#222" strokeWidth="1.4" />
              <circle cx={cx + 24} cy={cy - 24} r="10" fill={chairFill(1)} stroke="#222" strokeWidth="1.4" />
              <circle cx={cx - 24} cy={cy + 24} r="10" fill={chairFill(2)} stroke="#222" strokeWidth="1.4" />
              <circle cx={cx + 24} cy={cy + 24} r="10" fill={chairFill(3)} stroke="#222" strokeWidth="1.4" />
            </>
          )}
          <circle
            cx={cx}
            cy={cy}
            r="28"
            fill="#a8a095"
            stroke={isSelected ? '#f59e0b' : '#222'}
            strokeWidth={isSelected ? '3' : '1.8'}
            filter="url(#restobarShadow)"
          />
        </>
      );
    } else if (shape === 'square') {
      furniture = (
        <>
          <rect x={cx - 14} y={cy - 40} width="28" height="11" rx="4" fill={chairFill(0)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx - 14} y={cy + 29} width="28" height="11" rx="4" fill={chairFill(1)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx - 40} y={cy - 14} width="11" height="28" rx="4" fill={chairFill(2)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx + 29} y={cy - 14} width="11" height="28" rx="4" fill={chairFill(3)} stroke="#222" strokeWidth="1.4" />
          <rect
            x={cx - 28}
            y={cy - 28}
            width="56"
            height="56"
            rx="7"
            fill="#a8a095"
            stroke={isSelected ? '#f59e0b' : '#222'}
            strokeWidth={isSelected ? '3' : '1.8'}
            filter="url(#restobarShadow)"
          />
        </>
      );
    } else if (shape === 'rect6') {
      furniture = (
        <>
          <rect x={cx - 28} y={cy - 40} width="22" height="11" rx="4" fill={chairFill(0)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx + 6} y={cy - 40} width="22" height="11" rx="4" fill={chairFill(1)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx - 28} y={cy + 29} width="22" height="11" rx="4" fill={chairFill(2)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx + 6} y={cy + 29} width="22" height="11" rx="4" fill={chairFill(3)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx - 50} y={cy - 13} width="11" height="26" rx="4" fill={chairFill(4)} stroke="#222" strokeWidth="1.4" />
          <rect x={cx + 39} y={cy - 13} width="11" height="26" rx="4" fill={chairFill(5)} stroke="#222" strokeWidth="1.4" />
          <rect
            x={cx - 38}
            y={cy - 28}
            width="76"
            height="56"
            rx="7"
            fill="#a8a095"
            stroke={isSelected ? '#f59e0b' : '#222'}
            strokeWidth={isSelected ? '3' : '1.8'}
            filter="url(#restobarShadow)"
          />
        </>
      );
    } else if (shape === 'stool') {
      furniture = (
        <>
          <circle cx={cx + 42} cy={cy - 12} r="10" fill={chairFill(0)} stroke="#222" strokeWidth="1.4" />
          <circle cx={cx + 42} cy={cy + 12} r="10" fill={chairFill(1)} stroke="#222" strokeWidth="1.4" />
          <rect
            x={cx - 22}
            y={cy - 22}
            width="48"
            height="44"
            rx="7"
            fill="#a8a095"
            stroke={isSelected ? '#f59e0b' : '#222'}
            strokeWidth={isSelected ? '3' : '1.8'}
            filter="url(#restobarShadow)"
          />
        </>
      );
    } else if (shape === 'booth') {
      furniture = (
        <>
          <rect x={cx - 54} y={cy - 32} width="108" height="64" rx="8" fill="#5e5b54" stroke="#1e232a" strokeWidth="2" />
          <rect x={cx - 48} y={cy - 26} width="12" height="52" rx="4" fill="#757067" stroke="#222" strokeWidth="1" />
          <rect x={cx - 44} y={cy - 26} width="88" height="12" rx="4" fill="#757067" stroke="#222" strokeWidth="1" />
          <rect x={cx - 44} y={cy + 14} width="88" height="12" rx="4" fill="#757067" stroke="#222" strokeWidth="1" />
          <rect
            x={cx - 26}
            y={cy - 16}
            width="64"
            height="32"
            rx="5"
            fill="#b4aca0"
            stroke={isSelected ? '#f59e0b' : '#222'}
            strokeWidth={isSelected ? '2.5' : '1.5'}
            filter="url(#restobarShadow)"
          />
        </>
      );
    }

    const capLabel = avail.isPartial
      ? `${avail.freeSeats}/${table.capacity}p`
      : `${table.capacity}p`;

    return (
      <g
        key={table.id}
        onClick={() => !isBlockedByMode && onSelectTable(table.id)}
        style={{
          cursor: isBlockedByMode ? 'not-allowed' : 'pointer',
          opacity: isDimmed ? 0.25 : isBlockedByMode ? 0.65 : isTooSmall ? 0.6 : 1,
          transition: 'opacity 0.2s ease',
        }}
      >
        <title>
          {table.name} · {avail.freeSeats}/{table.capacity} asientos libres
        </title>
        {furniture}
        <rect
          x={cx - 19}
          y={cy - 12}
          width="38"
          height="24"
          rx="5"
          fill={badgeFill}
          stroke={badgeStroke}
          strokeWidth="1.5"
        />
        <text
          x={cx}
          y={cy - 1}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9.5"
          fontWeight="700"
        >
          {table.id}
        </text>
        <text
          x={cx}
          y={cy + 9}
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="7.5"
          fontWeight="600"
        >
          {capLabel}
        </text>
      </g>
    );
  };

  return (
    <section className="panel-card">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Plano Arquitectónico del Restobar</h2>
          <p className="panel-subtitle">
            Modo:{' '}
            <strong style={{ color: 'var(--amber)' }}>
              {bookingType === 'full' ? 'Reserva Total' : 'Reserva por Asientos'}
            </strong>{' '}
            · {partySize} {partySize === 1 ? 'persona' : 'personas'}
          </p>
        </div>
      </div>

      <div className="zone-tabs" role="tablist" aria-label="Zonas del restobar">
        {ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            className={`zone-tab ${activeZone === zone.id ? 'active' : ''}`}
            onClick={() => onChangeZone(zone.id)}
          >
            {zone.label}
          </button>
        ))}
      </div>

      <div className="legend">
        <span className="legend-item">
          <span className="legend-dot dot-available" /> Disponible
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: '#0284c7' }} /> Compartida (por asientos)
        </span>
        <span className="legend-item">
          <span className="legend-dot dot-selected" /> Seleccionada
        </span>
        <span className="legend-item">
          <span className="legend-dot dot-occupied" /> Ocupada
        </span>
      </div>

      <div
        style={{
          background: '#f8fafc',
          borderRadius: '14px',
          padding: '8px',
          border: '1px solid var(--border-strong)',
        }}
      >
        <svg
          viewBox="0 0 720 650"
          style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="restobarShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.32" />
            </filter>
            <pattern id="restobarTiles" width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill="#e8e5dc" />
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#dbd7cc" strokeWidth="1" />
            </pattern>
            <pattern id="restobarDeck" width="24" height="10" patternUnits="userSpaceOnUse">
              <rect width="24" height="10" fill="#9f9789" />
              <line x1="0" y1="10" x2="24" y2="10" stroke="#857d70" strokeWidth="1" />
            </pattern>
          </defs>

          <rect x="16" y="16" width="688" height="460" fill="url(#restobarTiles)" stroke="#1e232a" strokeWidth="6" />
          <rect x="16" y="476" width="688" height="158" fill="url(#restobarDeck)" stroke="#1e232a" strokeWidth="6" />

          {/* Baños */}
          <rect x="16" y="16" width="118" height="190" fill="#dcd8ce" stroke="#1e232a" strokeWidth="5" />
          <line x1="16" y1="111" x2="134" y2="111" stroke="#1e232a" strokeWidth="4" />
          <text x="75" y="68" textAnchor="middle" fill="#2d3748" fontSize="10" fontWeight="700">HOMBRES</text>
          <text x="75" y="164" textAnchor="middle" fill="#2d3748" fontSize="10" fontWeight="700">MUJERES</text>
          <rect x="26" y="28" width="14" height="18" rx="4" fill="#f7f5f0" stroke="#4a5568" strokeWidth="1.2" />
          <rect x="26" y="122" width="14" height="18" rx="4" fill="#f7f5f0" stroke="#4a5568" strokeWidth="1.2" />

          {/* Escenario & DJ */}
          <rect x="134" y="16" width="430" height="72" fill="#262930" stroke="#1e232a" strokeWidth="5" />
          <text x="349" y="48" textAnchor="middle" fill="#f59e0b" fontSize="13" fontWeight="700" letterSpacing="2">
            ESCENARIO · MÚSICA EN VIVO &amp; DJ
          </text>
          <text x="349" y="66" textAnchor="middle" fill="#94a3b8" fontSize="10">
            Frente acústico del salón
          </text>

          {/* Cocina */}
          <rect x="564" y="16" width="140" height="72" fill="#dcd8ce" stroke="#1e232a" strokeWidth="5" />
          <text x="634" y="56" textAnchor="middle" fill="#2d3748" fontSize="11" fontWeight="700">COCINA</text>

          {/* Barra */}
          <rect x="646" y="150" width="44" height="270" rx="4" fill="#9f9789" stroke="#1e232a" strokeWidth="2.2" filter="url(#restobarShadow)" />
          <text
            x="668"
            y="285"
            textAnchor="middle"
            fill="#1e232a"
            fontSize="13"
            fontWeight="700"
            letterSpacing="3"
            transform="rotate(-90 668 285)"
          >
            BARRA
          </text>

          {/* Doble puerta hacia Terraza */}
          <line x1="16" y1="476" x2="704" y2="476" stroke="#1e232a" strokeWidth="6" />
          <rect x="322" y="470" width="76" height="12" fill="#e8e5dc" />
          <path d="M 322 476 L 322 446 A 30 30 0 0 1 352 476" fill="none" stroke="#4a5568" strokeWidth="1.4" />
          <path d="M 398 476 L 398 446 A 30 30 0 0 0 368 476" fill="none" stroke="#4a5568" strokeWidth="1.4" />

          {/* Jardineras */}
          {renderPlanter(24, 212, 104, 16)}
          {renderPlanter(160, 456, 130, 16)}
          {renderPlanter(420, 456, 180, 16)}
          {renderPlanter(24, 608, 120, 18)}
          {renderPlanter(574, 608, 120, 18)}
          <circle cx="676" cy="116" r="16" fill="#4d5d4e" stroke="#2f3b30" strokeWidth="1.5" />

          {tables.map(renderTableSVG)}
        </svg>
      </div>
    </section>
  );
}
