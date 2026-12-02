import { restaurantConfig } from '../config/restaurantConfig';

/**
 * Formatea montos en USD: $12.50
 */
export function formatUSD(amount) {
  const value = Number(amount || 0);
  return `$${value.toFixed(2)}`;
}

/**
 * Formatea montos en Bolívares al estilo venezolano: Bs. 1.250,40
 */
export function formatBS(amountBs) {
  const value = Number(amountBs || 0);
  return `Bs. ${value.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Convierte USD a Bs usando la tasa BCV configurada.
 */
export function usdToBs(amountUsd, rate = restaurantConfig.bcvRate) {
  return Number(amountUsd || 0) * Number(rate || restaurantConfig.bcvRate);
}

/**
 * Genera un ID único de pedido: #REC-XXXX
 */
export function generateOrderId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `#REC-${num}`;
}

/**
 * Formatea un ítem del carrito para el mensaje de WhatsApp.
 */
function formatCartItemLine(item) {
  const lineTotal = formatUSD(item.unitPrice * item.quantity);

  // Para bebidas: mostrar presentación y sabor directamente en la línea principal
  // Ej. • 2x Refresco 1.5 Litros (Pepsi) — $6.40
  if (item.kitchen === 'bebidas') {
    const flavor = item.selectedOptions?.Sabor;
    const flavorPart = flavor ? ` (${flavor})` : '';
    const lines = [`• ${item.quantity}x ${item.name}${flavorPart} — ${lineTotal}`];
    if (item.notes && item.notes.trim()) {
      lines.push(`   ↳ Nota: "${item.notes.trim()}"`);
    }
    return lines.join('\n');
  }

  const sizePart = item.selectedSize ? ` (${item.selectedSize.label})` : '';
  const lines = [`• ${item.quantity}x ${item.name}${sizePart} — ${lineTotal}`];

  if (item.selectedOptions && Object.keys(item.selectedOptions).length > 0) {
    const opts = Object.entries(item.selectedOptions)
      .map(([label, value]) => `${label}: ${value}`)
      .join(' | ');
    lines.push(`   ↳ ${opts}`);
  }

  if (item.notes && item.notes.trim()) {
    lines.push(`   ↳ Nota: "${item.notes.trim()}"`);
  }

  return lines.join('\n');
}

const PAYMENT_METHOD_LABELS = {
  pago_movil: 'Pago Móvil (Bs.)',
  zelle: 'Zelle ($)',
  binance: 'Binance Pay (USDT)',
  cash: 'Efectivo ($)',
};

/**
 * Construye el mensaje estructurado de WhatsApp para pedidos de La Recova's.
 * Agrupa productos en Cucina Italiana, Cocina Mexicana y Bebidas e incluye
 * los detalles de pago manual (referencia de 4 dígitos y comprobante adjunto).
 */
export function buildWhatsAppMessage({
  orderId,
  items,
  subtotalUsd,
  deliveryType,
  customer,
  paymentMethod,
  paymentDetails = {},
}) {
  const italianaItems = items.filter((i) => i.kitchen === 'italiana');
  const mexicanaItems = items.filter((i) => i.kitchen === 'mexicana');
  const bebidasItems = items.filter((i) => i.kitchen === 'bebidas');
  const totalBs = usdToBs(subtotalUsd);
  const isDigitalPayment = ['pago_movil', 'zelle', 'binance'].includes(
    paymentMethod
  );

  const sections = [];

  sections.push(`*NUEVO PEDIDO — LA RECOVA'S*`);
  sections.push(`Orden: *${orderId}*`);
  sections.push(
    `Modalidad: *${
      deliveryType === 'delivery'
        ? 'Delivery'
        : 'Retiro en el restaurante (Pickup)'
    }*`
  );
  sections.push('');

  // Datos del cliente
  sections.push(`*DATOS DEL CLIENTE*`);
  sections.push(`• Nombre: ${customer.fullName}`);
  sections.push(`• Cédula: ${customer.idNumber}`);
  sections.push(`• Teléfono: ${customer.phone}`);

  if (deliveryType === 'delivery') {
    sections.push(`• Dirección: ${customer.address}`);
    if (customer.reference && customer.reference.trim()) {
      sections.push(`• Punto de referencia: ${customer.reference.trim()}`);
    }
    if (customer.gpsLink && customer.gpsLink.trim()) {
      sections.push(`• Ubicación GPS: ${customer.gpsLink.trim()}`);
    }
  } else {
    sections.push(`• Hora estimada de retiro: ${customer.pickupTime}`);
  }

  sections.push('');
  sections.push(`*DETALLE DEL PEDIDO*`);

  if (italianaItems.length > 0) {
    sections.push('');
    sections.push(`🇮🇹 *CUCINA ITALIANA*`);
    italianaItems.forEach((item) => sections.push(formatCartItemLine(item)));
  }

  if (mexicanaItems.length > 0) {
    sections.push('');
    sections.push(`🇲🇽 *COCINA MEXICANA*`);
    mexicanaItems.forEach((item) => sections.push(formatCartItemLine(item)));
  }

  if (bebidasItems.length > 0) {
    sections.push('');
    sections.push(`🥤 *BEBIDAS*`);
    bebidasItems.forEach((item) => sections.push(formatCartItemLine(item)));
  }

  sections.push('');
  sections.push(`*RESUMEN Y PAGO*`);
  sections.push(`• Total USD: *${formatUSD(subtotalUsd)}*`);

  if (paymentMethod === 'pago_movil') {
    sections.push(
      `• Total Bs. (Tasa BCV ${restaurantConfig.bcvRate.toFixed(2)}): *${formatBS(totalBs)}*`
    );
  }

  sections.push(
    `• Método de pago: *${PAYMENT_METHOD_LABELS[paymentMethod] || paymentMethod}*`
  );

  if (isDigitalPayment) {
    if (paymentDetails.referenceLast4?.trim()) {
      sections.push(
        `• Referencia (últimos 4 dígitos): *${paymentDetails.referenceLast4.trim()}*`
      );
    }
    sections.push(`• Comprobante: Adjunto en este chat`);
  } else if (paymentMethod === 'cash' && paymentDetails.cashBill?.trim()) {
    sections.push(`• Paga con billete de: ${paymentDetails.cashBill.trim()}`);
  }

  if (deliveryType === 'delivery') {
    sections.push('');
    sections.push(`_${restaurantConfig.delivery.feeNote}._`);
  }

  sections.push('');
  sections.push(
    `Enviado desde la web oficial de *La Recova's* (${restaurantConfig.instagramHandle})`
  );

  return sections.join('\n');
}

/**
 * Devuelve la URL completa de WhatsApp lista para abrir en nueva pestaña.
 */
export function buildWhatsAppUrl(message) {
  const cleanPhone = restaurantConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
