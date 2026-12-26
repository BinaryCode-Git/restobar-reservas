export const ZONES = [
  { id: 'all', label: 'Todo el local' },
  { id: 'salon', label: 'Salón & Escenario' },
  { id: 'barra', label: 'Barra & Lounge' },
  { id: 'terraza', label: 'Terraza' },
];

export const TABLES = [
  // Salón Principal (8 mesas)
  {
    id: 'M1',
    name: 'Mesa 01',
    zone: 'salon',
    capacity: 2,
    shape: 'round',
    areaLabel: 'Primera fila · Escenario',
    features: ['Frente al escenario', 'Íntima'],
  },
  {
    id: 'M2',
    name: 'Mesa 02',
    zone: 'salon',
    capacity: 4,
    shape: 'rect',
    areaLabel: 'Frente al escenario',
    features: ['Vista central', 'Acústica ideal'],
  },
  {
    id: 'M3',
    name: 'Mesa 03',
    zone: 'salon',
    capacity: 4,
    shape: 'rect',
    areaLabel: 'Primera fila · DJ',
    features: ['Cerca del DJ', 'Enchufe'],
  },
  {
    id: 'M4',
    name: 'Mesa 04',
    zone: 'salon',
    capacity: 4,
    shape: 'round',
    areaLabel: 'Centro · Pista',
    features: ['Redonda', 'Central'],
  },
  {
    id: 'M5',
    name: 'Mesa 05',
    zone: 'salon',
    capacity: 4,
    shape: 'round',
    areaLabel: 'Centro · Pista',
    features: ['Redonda', 'Central'],
  },
  {
    id: 'M6',
    name: 'Mesa 06',
    zone: 'salon',
    capacity: 6,
    shape: 'rect',
    areaLabel: 'Salón · Grupos',
    features: ['Mesa amplia', 'Grupos'],
  },
  {
    id: 'M7',
    name: 'Mesa 07',
    zone: 'salon',
    capacity: 4,
    shape: 'rect',
    areaLabel: 'Salón Sur',
    features: ['Cerca a terraza'],
  },
  {
    id: 'M8',
    name: 'Mesa 08',
    zone: 'salon',
    capacity: 4,
    shape: 'rect',
    areaLabel: 'Salón Sur',
    features: ['Cerca a barra'],
  },
  // Barra & Booths (4 mesas)
  {
    id: 'B1',
    name: 'Barra 01',
    zone: 'barra',
    capacity: 2,
    shape: 'stool',
    areaLabel: 'Taburetes Barra',
    features: ['Vista coctelería'],
  },
  {
    id: 'B2',
    name: 'Barra 02',
    zone: 'barra',
    capacity: 2,
    shape: 'stool',
    areaLabel: 'Taburetes Barra',
    features: ['Vista coctelería'],
  },
  {
    id: 'B3',
    name: 'Booth 01',
    zone: 'barra',
    capacity: 4,
    shape: 'booth',
    areaLabel: 'Zona Booths',
    features: ['Sofá reservado'],
  },
  {
    id: 'B4',
    name: 'Booth 02',
    zone: 'barra',
    capacity: 6,
    shape: 'booth',
    areaLabel: 'Zona Booths VIP',
    features: ['Sofá amplio', 'Grupos'],
  },
  // Terraza (4 mesas)
  {
    id: 'T1',
    name: 'Terraza 01',
    zone: 'terraza',
    capacity: 4,
    shape: 'round',
    areaLabel: 'Patio abierto',
    features: ['Aire libre'],
  },
  {
    id: 'T2',
    name: 'Terraza 02',
    zone: 'terraza',
    capacity: 4,
    shape: 'round',
    areaLabel: 'Patio central',
    features: ['Aire libre'],
  },
  {
    id: 'T3',
    name: 'Terraza 03',
    zone: 'terraza',
    capacity: 6,
    shape: 'rect',
    areaLabel: 'Patio calefaccionado',
    features: ['Calefactor', 'Vista calle'],
  },
  {
    id: 'T4',
    name: 'Terraza VIP',
    zone: 'terraza',
    capacity: 8,
    shape: 'booth',
    areaLabel: 'Pérgola VIP',
    features: ['Pérgola privada', 'Grupos'],
  },
];

export const TIME_SLOTS = ['18:00', '19:30', '21:00', '22:30', '00:00'];

export const OCCASIONS = [
  'Cena casual',
  'After Office',
  'Cumpleaños',
  'Aniversario',
  'Reunión / Negocios',
];

export const STATUS_LABELS = {
  confirmada: 'Confirmada',
  sentada: 'En Mesa',
  completada: 'Completada',
  cancelada: 'Cancelada',
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'Toda la carta' },
  { id: 'cocteles', label: 'Cócteles de Autor' },
  { id: 'cervezas', label: 'Cervezas & Shots' },
  { id: 'picar', label: 'Para Picar' },
  { id: 'platos', label: 'Burgers & Platos' },
  { id: 'sin_alcohol', label: 'Sin Alcohol' },
];

export const MENU_ITEMS = [
  {
    id: 'c1',
    name: 'Ámbar Smoked Negroni',
    category: 'cocteles',
    price: 36,
    prepMinutes: 5,
    emoji: '🥃',
    badge: 'Firma de la casa',
    tags: ['Ahumado', 'Intenso'],
    description:
      'Gin botánico, vermouth rosso, Campari macerado en naranja y humo de roble.',
  },
  {
    id: 'c2',
    name: 'Maracuyá Sour Nocturno',
    category: 'cocteles',
    price: 32,
    prepMinutes: 4,
    emoji: '🍸',
    badge: 'Más pedido',
    tags: ['Refrescante', 'Cítrico'],
    description:
      'Pisco quebranta, pulpa fresca de maracuyá, jarabe de kion y espuma cítrica.',
  },
  {
    id: 'c3',
    name: 'Lychee & Rosemary Spritz',
    category: 'cocteles',
    price: 30,
    prepMinutes: 4,
    emoji: '🥂',
    badge: '2x1 hasta 20:00',
    tags: ['Suave', 'Floral'],
    description:
      'Prosecco, licor de lychee, agua tónica artesanal y romero fresco flameado.',
  },
  {
    id: 'b1',
    name: 'Vuelo de Cervezas Artesanales (4x)',
    category: 'cervezas',
    price: 44,
    prepMinutes: 3,
    emoji: '🍺',
    badge: 'Ideal compartir',
    tags: ['IPA', 'Amber', 'Stout', 'Golden'],
    description:
      'Cuatro vasos de 250 ml con nuestra selección rotativa de cervecerías locales.',
  },
  {
    id: 'b2',
    name: 'Tabla de 4 Shots Fire & Mint',
    category: 'cervezas',
    price: 48,
    prepMinutes: 3,
    emoji: '🔥',
    badge: 'Fiesta',
    tags: ['Tequila', 'Hierbabuena'],
    description:
      'Tequila reposado con miel de agave, lima y toque picante de rocoto dulce.',
  },
  {
    id: 'p1',
    name: 'Tequeños de Lomo Saltado (8 und)',
    category: 'picar',
    price: 34,
    prepMinutes: 10,
    emoji: '🥟',
    badge: 'Top ventas',
    tags: ['Crujiente'],
    description:
      'Rellenos de lomo fino salteado al wok con salsa huancaína ahumada.',
  },
  {
    id: 'p2',
    name: 'Tabla Ámbar para Compartir',
    category: 'picar',
    price: 68,
    prepMinutes: 12,
    emoji: '🧀',
    badge: 'Para 3-4 pers.',
    tags: ['Quesos', 'Charcutería'],
    description:
      'Quesos maduros, jamón serrano, aceitunas botija, frutos secos y pan artesanal.',
  },
  {
    id: 'p3',
    name: 'Coliflor Crispy Teriyaki',
    category: 'picar',
    price: 28,
    prepMinutes: 9,
    emoji: '🥦',
    badge: 'Vegano',
    tags: ['Vegano', 'Agridulce'],
    description:
      'Floretes crocantes glaseados en teriyaki de ajonjolí tostado y cebollín.',
  },
  {
    id: 'm1',
    name: 'Smash Burger Trufada',
    category: 'platos',
    price: 42,
    prepMinutes: 14,
    emoji: '🍔',
    badge: 'Recomendado',
    tags: ['Doble carne', 'Papas rústicas'],
    description:
      'Doble smash de res angus, queso cheddar maduro, cebolla caramelizada y mayo de trufa.',
  },
  {
    id: 'm2',
    name: 'Tacos de Pork Belly (3 und)',
    category: 'platos',
    price: 38,
    prepMinutes: 12,
    emoji: '🌮',
    badge: 'Picante suave',
    tags: ['Panceta crocante'],
    description:
      'Panceta glaseada en tamarindo, pico de gallo de mango y palta cremosa.',
  },
  {
    id: 's1',
    name: 'Mocktail Berry Hibiscus',
    category: 'sin_alcohol',
    price: 20,
    prepMinutes: 3,
    emoji: '🍹',
    badge: '0% Alcohol',
    tags: ['Refrescante', 'Antioxidante'],
    description:
      'Infusión fría de flor de jamaica, frutos rojos machacados y ginger beer.',
  },
  {
    id: 's2',
    name: 'Limonada de Hierba Luisa & Menta',
    category: 'sin_alcohol',
    price: 16,
    prepMinutes: 3,
    emoji: '🍋',
    badge: 'Clásico',
    tags: ['Natural'],
    description: 'Limón recién exprimido, infusión de hierba luisa y menta fresca.',
  },
];

export const ORDER_STATUS_STEPS = [
  { key: 'pagado', label: 'Pago Confirmado' },
  { key: 'preparando', label: 'En Preparación' },
  { key: 'listo', label: 'Listo para Servir' },
  { key: 'entregado', label: 'Entregado' },
];

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Tarjeta Crédito / Débito', hint: 'Visa, Mastercard, Amex' },
  { id: 'yape', label: 'Yape / Plin (QR)', hint: 'Pago instantáneo sin comisión' },
  { id: 'wallet', label: 'Apple Pay / Google Pay', hint: 'Confirmación en 1 toque' },
];

export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateReservationCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `AMB-${num}`;
}

export function generateOrderCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `PED-${num}`;
}

export function createInitialReservations() {
  const today = getTodayISO();
  return [
    {
      id: 'res-demo-1',
      code: 'AMB-4102',
      date: today,
      time: '21:00',
      partySize: 4,
      tableId: 'M2',
      bookingType: 'full',
      customerName: 'Camila Mendoza',
      phone: '+51 987 654 321',
      email: 'camila@ejemplo.com',
      occasion: 'Cumpleaños',
      notes: 'Traen torta, piden velita al final.',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'res-demo-2',
      code: 'AMB-4105',
      date: today,
      time: '21:00',
      partySize: 2,
      tableId: 'B1',
      bookingType: 'seats',
      customerName: 'Diego Paredes',
      phone: '+51 912 345 678',
      email: '',
      occasion: 'After Office',
      notes: 'Prefiere tragos de autor.',
      status: 'sentada',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'res-demo-3',
      code: 'AMB-4118',
      date: today,
      time: '19:30',
      partySize: 6,
      tableId: 'T2',
      customerName: 'Lucía Fernández',
      phone: '+51 998 112 233',
      email: 'lucia.f@ejemplo.com',
      occasion: 'Reunión / Negocios',
      notes: 'Factura a nombre de empresa.',
      status: 'completada',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'res-demo-4',
      code: 'AMB-4124',
      date: today,
      time: '22:30',
      partySize: 8,
      tableId: 'T3',
      bookingType: 'full',
      customerName: 'Mateo Quispe',
      phone: '+51 955 778 899',
      email: '',
      occasion: 'Cena casual',
      notes: '1 persona celíaca en el grupo.',
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    },
  ];
}

export function createInitialOrders() {
  return [
    {
      id: 'ord-demo-1',
      code: 'PED-3041',
      tableId: 'B1',
      items: [
        { id: 'c1', name: 'Ámbar Smoked Negroni', price: 36, quantity: 2, emoji: '🥃' },
        { id: 'p1', name: 'Tequeños de Lomo Saltado (8 und)', price: 34, quantity: 1, emoji: '🥟' },
      ],
      total: 106,
      notes: 'Negroni con poco hielo.',
      paymentMethod: 'yape',
      status: 'preparando',
      createdAt: new Date(Date.now() - 6 * 60000).toISOString(),
    },
    {
      id: 'ord-demo-2',
      code: 'PED-3045',
      tableId: 'M2',
      items: [
        { id: 'm1', name: 'Smash Burger Trufada', price: 42, quantity: 2, emoji: '🍔' },
        { id: 'c2', name: 'Maracuyá Sour Nocturno', price: 32, quantity: 2, emoji: '🍸' },
      ],
      total: 148,
      notes: 'Una burger sin cebolla.',
      paymentMethod: 'card',
      status: 'listo',
      createdAt: new Date(Date.now() - 11 * 60000).toISOString(),
    },
  ];
}
