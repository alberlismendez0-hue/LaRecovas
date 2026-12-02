/**
 * Configuración centralizada de La Recova's.
 * Actualiza aquí tasa BCV, número de WhatsApp, horarios y datos de pago.
 */

export const BCV_RATE = 58.45; // Tasa BCV referencial (Bs por USD) — actualizar diariamente

export const restaurantConfig = {
  name: "La Recova's",
  tagline: 'Dos cocinas, una misma casa',
  instagramHandle: '@larecova.ve',
  instagramUrl: 'https://instagram.com/larecova.ve',
  whatsappNumber: '584140000000', // Formato internacional sin + ni espacios (Ej. 584141234567)
  whatsappDisplay: '+58 414-000-0000',

  // Tasa de cambio BCV
  bcvRate: BCV_RATE,

  // Horario y estado de atención
  schedule: {
    label: 'Mar a Dom · 12:00 PM – 11:00 PM',
    shortLabel: '12:00 PM – 11:00 PM',
    daysOpen: [0, 2, 3, 4, 5, 6], // 0=Dom, 1=Lun (Cerrado), 2..6=Mar..Sab
    openHour: 12,
    closeHour: 23,
    forceOpenForOrders: true,
  },

  // Ubicación del restaurante
  location: {
    title: "La Recova's Restaurante",
    address: 'Av. Principal, N.º 14, Zona Este',
    city: 'Venezuela',
    mapsUrl: 'https://maps.google.com/?q=La+Recovas+Venezuela',
  },

  // Opciones de entrega
  delivery: {
    estimatedTime: '35 – 50 min',
    feeNote: 'Costo de delivery coordinado según zona',
  },
  pickup: {
    estimatedTime: '20 – 30 min',
    timeSlots: [
      'Lo antes posible (20 – 30 min)',
      'En 45 minutos',
      'En 1 hora',
      'Hoy · 1:00 PM',
      'Hoy · 2:00 PM',
      'Hoy · 6:00 PM',
      'Hoy · 7:00 PM',
      'Hoy · 8:00 PM',
      'Hoy · 9:00 PM',
    ],
  },

  // Datos de pago configurables
  payments: {
    pagoMovil: {
      bankName: 'BBVA Provincial',
      bankCode: '0108',
      rif: 'J-50123456-7',
      phone: '0414-0000000',
      merchantName: "Inversiones La Recova's, C.A.",
    },
    zelle: {
      email: 'pagos@larecovas.com',
      holderName: "La Recova's Hospitality LLC",
      note: 'Por favor indicar tu nombre en el memo.',
    },
    binance: {
      payId: '482910374',
      email: 'binance@larecovas.com',
      holderName: "La Recova's VE",
      note: 'Transferencia en USDT vía Binance Pay (sin comisión).',
    },
    cash: {
      currency: 'USD ($)',
      note: 'Indícanos con qué billete pagas para llevar vuelto exacto.',
    },
  },

  legalNotice: 'Exige tu factura en caja',
};

export const ID_PREFIXES = ['V', 'E', 'J', 'P'];
