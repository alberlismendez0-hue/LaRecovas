import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Bike,
  Store,
  MapPin,
  Copy,
  Check,
  Loader2,
  MessageCircle,
  AlertCircle,
  CreditCard,
  Banknote,
  Wallet,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Upload,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ID_PREFIXES, restaurantConfig } from '../config/restaurantConfig';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatBS,
  formatUSD,
  generateOrderId,
} from '../utils/whatsappFormatter';

const PAYMENT_METHODS = [
  {
    id: 'pago_movil',
    title: 'Pago Móvil',
    subtitle: 'Bolívares (Bs.)',
    icon: Building2,
  },
  {
    id: 'zelle',
    title: 'Zelle',
    subtitle: 'Dólares ($)',
    icon: CreditCard,
  },
  {
    id: 'binance',
    title: 'Binance Pay',
    subtitle: 'USDT',
    icon: Wallet,
  },
  {
    id: 'cash',
    title: 'Efectivo ($)',
    subtitle: 'Pago al recibir',
    icon: Banknote,
  },
];

function CopyRow({ label, value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-sand bg-surface px-3 py-2.5">
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-warm-gray">
          {label}
        </p>
        <p className="truncate text-xs font-semibold text-charcoal sm:text-sm">
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:px-3 sm:text-xs ${
          copied
            ? 'border-mexicana/30 bg-mexicana-light text-mexicana'
            : 'border-sand bg-ivory text-walnut hover:border-cedar hover:bg-cedar-light/60'
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            <span>Copiado</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Copiar</span>
          </>
        )}
      </button>
    </div>
  );
}

export default function CheckoutModal({ isOpen, onClose }) {
  const { items, subtotalUsd, subtotalBs, clearCart } = useCart();
  const fileInputRef = useRef(null);

  // Delivery / Pickup state
  const [deliveryType, setDeliveryType] = useState('delivery');
  const [fullName, setFullName] = useState('');
  const [idPrefix, setIdPrefix] = useState('V');
  const [idDigits, setIdDigits] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [reference, setReference] = useState('');
  const [gpsLink, setGpsLink] = useState('');
  const [gpsStatus, setGpsStatus] = useState('idle'); // idle | loading | done | error
  const [pickupTime, setPickupTime] = useState(
    restaurantConfig.pickup.timeSlots[0]
  );

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState('pago_movil');
  const [copiedAllPm, setCopiedAllPm] = useState(false);

  // Digital payment verification (mandatory for Pago Móvil, Zelle, Binance)
  const [referenceLast4, setReferenceLast4] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);
  const [receiptPreviewUrl, setReceiptPreviewUrl] = useState('');

  // Cash payment field (optional)
  const [cashBill, setCashBill] = useState('');

  // UI state
  const [errorMsg, setErrorMsg] = useState('');
  const [orderSummaryOpen, setOrderSummaryOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Revoke preview object URL to avoid memory leaks
  useEffect(() => {
    return () => {
      if (receiptPreviewUrl) {
        URL.revokeObjectURL(receiptPreviewUrl);
      }
    };
  }, [receiptPreviewUrl]);

  if (!isOpen) return null;

  const isDigitalPayment = ['pago_movil', 'zelle', 'binance'].includes(
    paymentMethod
  );

  const isCustomerValid =
    fullName.trim().length >= 3 &&
    idDigits.replace(/\D/g, '').length >= 5 &&
    phone.replace(/\D/g, '').length >= 10 &&
    (deliveryType === 'delivery'
      ? address.trim().length >= 8
      : Boolean(pickupTime));

  const isPaymentValid = isDigitalPayment
    ? referenceLast4.length === 4 && Boolean(receiptFile)
    : true;

  const canSubmit = isCustomerValid && isPaymentValid;

  const handleCaptureGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('error');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setGpsLink(
          `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`
        );
        setGpsStatus('done');
      },
      () => {
        setGpsStatus('error');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleCopyAllPagoMovil = async () => {
    const pm = restaurantConfig.payments.pagoMovil;
    const text = [
      `Banco: ${pm.bankName} (${pm.bankCode})`,
      `RIF: ${pm.rif}`,
      `Teléfono: ${pm.phone}`,
      `Monto exacto: ${formatBS(subtotalBs)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllPm(true);
      setTimeout(() => setCopiedAllPm(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const handleReceiptChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Selecciona una imagen válida para el comprobante de pago.');
      return;
    }

    if (receiptPreviewUrl) {
      URL.revokeObjectURL(receiptPreviewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    setReceiptFile(file);
    setReceiptPreviewUrl(previewUrl);
    setErrorMsg('');
  };

  const handleRemoveReceipt = () => {
    if (receiptPreviewUrl) {
      URL.revokeObjectURL(receiptPreviewUrl);
    }
    setReceiptFile(null);
    setReceiptPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateForm = () => {
    if (!fullName.trim() || fullName.trim().length < 3) {
      return 'Ingresa tu nombre completo para procesar el pedido.';
    }
    if (!idDigits.trim() || idDigits.replace(/\D/g, '').length < 5) {
      return 'Ingresa un número de cédula válido.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      return 'Ingresa un número de teléfono (WhatsApp) válido.';
    }
    if (
      deliveryType === 'delivery' &&
      (!address.trim() || address.trim().length < 8)
    ) {
      return 'Ingresa tu dirección exacta de entrega para el Delivery.';
    }
    if (deliveryType === 'pickup' && !pickupTime) {
      return 'Selecciona una hora estimada de retiro en el restaurante.';
    }
    if (isDigitalPayment) {
      if (referenceLast4.length !== 4) {
        return 'Ingresa los últimos 4 dígitos de la transferencia o referencia.';
      }
      if (!receiptFile) {
        return 'Carga la captura de pantalla de tu comprobante de pago antes de enviar.';
      }
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const orderId = generateOrderId();
    const customer = {
      fullName: fullName.trim(),
      idNumber: `${idPrefix}-${idDigits.replace(/\D/g, '')}`,
      phone: phone.trim(),
      address: address.trim(),
      reference: reference.trim(),
      gpsLink: gpsLink.trim(),
      pickupTime,
    };

    const whatsappMessage = buildWhatsAppMessage({
      orderId,
      items,
      subtotalUsd,
      deliveryType,
      customer,
      paymentMethod,
      paymentDetails: {
        referenceLast4,
        cashBill,
      },
    });
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setCompletedOrder({
      orderId,
      paymentMethod,
      isDigital: isDigitalPayment,
      referenceLast4,
      whatsappMessage,
      whatsappUrl,
      totalUsd: subtotalUsd,
      totalBs: subtotalBs,
    });
    clearCart();
  };

  const handleFinishAndClose = () => {
    setCompletedOrder(null);
    setReferenceLast4('');
    handleRemoveReceipt();
    setCashBill('');
    setErrorMsg('');
    onClose();
  };

  const handleCopySummary = async () => {
    if (!completedOrder?.whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(completedOrder.whatsappMessage);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Ignore
    }
  };

  const pm = restaurantConfig.payments.pagoMovil;

  // =========================================================================
  // PANTALLA DE CONFIRMACIÓN DE PEDIDO ENVIADO A WHATSAPP
  // =========================================================================
  if (completedOrder) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Confirmación de pedido"
      >
        <div className="w-full max-w-lg animate-slide-up overflow-hidden rounded-3xl border border-sand bg-ivory shadow-elevated">
          <div className="border-b border-sand bg-surface px-6 pb-6 pt-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-mexicana-light text-mexicana ring-8 ring-mexicana-light/60">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cedar">
              Pedido Generado
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-walnut sm:text-3xl">
              ¡Gracias por tu pedido!
            </h2>
            <p className="mt-2 text-sm text-warm-gray">
              {completedOrder.isDigital
                ? 'Se abrió WhatsApp con el detalle de tu pedido. Recuerda adjuntar la captura de tu comprobante en el chat para confirmar tu pago.'
                : 'Se abrió WhatsApp con el detalle completo de tu pedido para coordinar tu entrega.'}
            </p>
          </div>

          <div className="space-y-4 p-6">
            <div className="space-y-2.5 rounded-2xl border border-sand bg-surface p-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-warm-gray">ID del Pedido</span>
                <span className="font-bold tracking-wide text-walnut">
                  {completedOrder.orderId}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-warm-gray">Total USD</span>
                <span className="font-bold tabular-nums text-charcoal">
                  {formatUSD(completedOrder.totalUsd)}
                </span>
              </div>

              {completedOrder.paymentMethod === 'pago_movil' && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-warm-gray">Total Bolívares</span>
                  <span className="font-bold tabular-nums text-cedar">
                    {formatBS(completedOrder.totalBs)}
                  </span>
                </div>
              )}

              {completedOrder.isDigital && completedOrder.referenceLast4 && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-warm-gray">Referencia (4 dígitos)</span>
                  <span className="font-mono font-bold text-walnut">
                    {completedOrder.referenceLast4}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href={completedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-mexicana px-5 py-3.5 text-sm font-semibold text-surface shadow-soft transition-colors hover:bg-mexicana-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Abrir nuevamente en WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-sand bg-surface px-4 py-2.5 text-xs font-semibold text-walnut transition-colors hover:bg-sand-light"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-mexicana" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar resumen</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleFinishAndClose}
                  className="rounded-full border border-sand bg-surface px-4 py-2.5 text-xs font-semibold text-walnut transition-colors hover:bg-sand-light"
                >
                  Volver al menú
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // FORMULARIO DE CHECKOUT MANUAL (COPIAR DATOS + COMPROBANTE + 4 DÍGITOS)
  // =========================================================================
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-[3px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-2xl animate-slide-up flex-col overflow-hidden rounded-t-3xl border border-sand bg-ivory shadow-elevated sm:rounded-3xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sand bg-surface px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cedar">
              Finalizar Orden · {restaurantConfig.name}
            </p>
            <h2
              id="checkout-modal-title"
              className="font-serif text-xl font-semibold text-walnut sm:text-2xl"
            >
              Entrega y Método de Pago
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand-light"
            aria-label="Cerrar checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-5 overflow-x-hidden overflow-y-auto px-4 py-5 sm:px-6">
            {/* Collapsible Order Summary Bar */}
            <div className="rounded-2xl border border-sand bg-surface">
              <button
                type="button"
                onClick={() => setOrderSummaryOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
                    Resumen ({items.reduce((a, i) => a + i.quantity, 0)}{' '}
                    {items.reduce((a, i) => a + i.quantity, 0) === 1
                      ? 'artículo'
                      : 'artículos'}
                    )
                  </p>
                  <p className="mt-0.5 text-sm font-bold tabular-nums text-walnut">
                    {formatUSD(subtotalUsd)}{' '}
                    <span className="font-normal text-warm-gray">
                      · {formatBS(subtotalBs)}
                    </span>
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-cedar">
                  {orderSummaryOpen ? 'Ocultar' : 'Ver detalle'}
                  {orderSummaryOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {orderSummaryOpen && (
                <div className="space-y-2 border-t border-sand/80 px-4 py-3 text-xs">
                  {items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 text-charcoal">
                        <span className="font-semibold">{item.quantity}x</span>{' '}
                        {item.name}
                        {item.selectedSize ? ` (${item.selectedSize.label})` : ''}
                        {item.kitchen === 'bebidas' && item.selectedOptions?.Sabor
                          ? ` (${item.selectedOptions.Sabor})`
                          : ''}
                        <span className="ml-1.5 text-[10px] uppercase tracking-wider text-warm-gray">
                          [
                          {item.kitchen === 'italiana'
                            ? 'Italiana'
                            : item.kitchen === 'mexicana'
                            ? 'Mexicana'
                            : 'Bebidas'}
                          ]
                        </span>
                      </div>
                      <span className="shrink-0 font-semibold tabular-nums text-cedar">
                        {formatUSD(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ===================================================== */}
            {/* BLOQUE 1: TIPO DE ENTREGA Y DATOS DEL CLIENTE         */}
            {/* ===================================================== */}
            <section className="space-y-4 rounded-2xl border border-sand bg-surface p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cedar-light text-xs font-bold text-cedar">
                  1
                </span>
                <h3 className="font-serif text-lg font-semibold text-walnut">
                  Tipo de Entrega y Tus Datos
                </h3>
              </div>

              {/* Delivery vs Pickup Toggle */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition-all sm:text-sm ${
                    deliveryType === 'delivery'
                      ? 'border-walnut bg-walnut text-surface shadow-sm'
                      : 'border-sand bg-ivory text-charcoal hover:border-cedar/60'
                  }`}
                >
                  <Bike className="h-4 w-4 shrink-0" />
                  <span>Delivery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition-all sm:text-sm ${
                    deliveryType === 'pickup'
                      ? 'border-walnut bg-walnut text-surface shadow-sm'
                      : 'border-sand bg-ivory text-charcoal hover:border-cedar/60'
                  }`}
                >
                  <Store className="h-4 w-4 shrink-0" />
                  <span className="leading-tight text-left sm:text-center">
                    Retiro en el restaurante (Pickup)
                  </span>
                </button>
              </div>

              {/* Customer Inputs */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-charcoal">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. María Fernanda Pérez"
                    className="w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-charcoal">
                    Cédula *
                  </label>
                  <div className="flex gap-1.5">
                    <select
                      value={idPrefix}
                      onChange={(e) => setIdPrefix(e.target.value)}
                      className="rounded-xl border border-sand bg-ivory/60 px-2.5 py-2.5 text-sm font-semibold text-charcoal focus:border-cedar"
                      aria-label="Prefijo de cédula"
                    >
                      {ID_PREFIXES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={idDigits}
                      onChange={(e) =>
                        setIdDigits(e.target.value.replace(/[^\d]/g, ''))
                      }
                      placeholder="20123456"
                      className="min-w-0 w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-charcoal">
                    Teléfono (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0414-1234567"
                    className="w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                  />
                </div>
              </div>

              {/* Conditional Delivery or Pickup Inputs */}
              {deliveryType === 'delivery' ? (
                <div className="space-y-3.5 pt-1">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-charcoal">
                      Dirección exacta *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Urbanización, calle, edificio / casa, número de apartamento..."
                      className="w-full resize-none rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-charcoal">
                      Punto de referencia
                    </label>
                    <input
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder="Ej. Frente a la plaza, portón negro..."
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                    />
                  </div>

                  {/* Optional GPS Location */}
                  <div>
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-semibold text-charcoal">
                        Ubicación GPS{' '}
                        <span className="font-normal text-warm-gray">
                          (opcional)
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={handleCaptureGps}
                        disabled={gpsStatus === 'loading'}
                        className="inline-flex items-center gap-1.5 rounded-full border border-cedar/40 bg-cedar-light/80 px-3 py-1 text-[11px] font-semibold text-walnut transition-colors hover:bg-cedar-light"
                      >
                        {gpsStatus === 'loading' ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <MapPin className="h-3 w-3 text-cedar" />
                        )}
                        {gpsStatus === 'done'
                          ? 'Ubicación adjuntada'
                          : 'Usar mi ubicación actual'}
                      </button>
                    </div>
                    <input
                      type="url"
                      value={gpsLink}
                      onChange={(e) => setGpsLink(e.target.value)}
                      placeholder="https://maps.google.com/?q=... (o usa el botón GPS)"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2 text-xs text-charcoal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                    />
                    {gpsStatus === 'error' && (
                      <p className="mt-1 text-[11px] text-cedar">
                        No pudimos acceder a tu GPS automáticamente. Puedes pegar tu enlace de Google Maps manualmente.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-charcoal">
                      Hora estimada de retiro *
                    </label>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal focus:border-cedar focus:bg-surface"
                    >
                      {restaurantConfig.pickup.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-xl border border-sand/80 bg-ivory px-3.5 py-2.5 text-xs text-warm-gray">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cedar" />
                    <div className="min-w-0">
                      <p className="font-semibold text-walnut">
                        {restaurantConfig.location.title}
                      </p>
                      <p className="break-words">
                        {restaurantConfig.location.address}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* ===================================================== */}
            {/* BLOQUE 2: MÉTODO DE PAGO + DATOS + COMPROBANTE        */}
            {/* ===================================================== */}
            <section className="space-y-4 rounded-2xl border border-sand bg-surface p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cedar-light text-xs font-bold text-cedar">
                  2
                </span>
                <h3 className="font-serif text-lg font-semibold text-walnut">
                  Método de Pago
                </h3>
              </div>

              {/* Payment Method Cards */}
              <div className="grid grid-cols-2 gap-2.5">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const selected = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => {
                        setPaymentMethod(method.id);
                        setErrorMsg('');
                      }}
                      className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-walnut bg-walnut-light ring-1 ring-walnut/20'
                          : 'border-sand bg-ivory/60 hover:border-cedar/60'
                      }`}
                    >
                      <Icon
                        className={`mb-1.5 h-4 w-4 ${
                          selected ? 'text-walnut' : 'text-warm-gray'
                        }`}
                      />
                      <span className="text-xs font-bold text-walnut sm:text-sm">
                        {method.title}
                      </span>
                      <span className="text-[11px] text-warm-gray">
                        {method.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 1. PAGO MÓVIL (BS.) */}
              {paymentMethod === 'pago_movil' && (
                <div className="space-y-3 rounded-2xl border border-sand bg-ivory/80 p-3.5 sm:p-4">
                  {/* Exact Bs Amount + Copy All */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sand bg-surface px-3.5 py-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-warm-gray">
                        Monto exacto a transferir
                      </p>
                      <p className="text-lg font-bold tabular-nums text-walnut sm:text-xl">
                        {formatBS(subtotalBs)}
                      </p>
                      <p className="text-[11px] tabular-nums text-warm-gray">
                        Tasa BCV: Bs. {restaurantConfig.bcvRate.toFixed(2)} ·{' '}
                        {formatUSD(subtotalUsd)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAllPagoMovil}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                        copiedAllPm
                          ? 'border-mexicana/30 bg-mexicana-light text-mexicana'
                          : 'border-walnut bg-walnut text-surface hover:bg-walnut-dark'
                      }`}
                    >
                      {copiedAllPm ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>✓ Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar todo</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <CopyRow
                      label="Banco"
                      value={`${pm.bankName} (${pm.bankCode})`}
                    />
                    <CopyRow label="RIF" value={pm.rif} />
                    <CopyRow label="Teléfono" value={pm.phone} />
                  </div>
                </div>
              )}

              {/* 2. ZELLE ($) */}
              {paymentMethod === 'zelle' && (
                <div className="space-y-3 rounded-2xl border border-sand bg-ivory/80 p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sand bg-surface px-3.5 py-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-warm-gray">
                      Monto a transferir
                    </span>
                    <span className="text-base font-bold tabular-nums text-walnut">
                      {formatUSD(subtotalUsd)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <CopyRow
                      label="Correo Zelle"
                      value={restaurantConfig.payments.zelle.email}
                    />
                    <CopyRow
                      label="Titular"
                      value={restaurantConfig.payments.zelle.holderName}
                    />
                  </div>
                  <p className="text-xs text-warm-gray">
                    {restaurantConfig.payments.zelle.note}
                  </p>
                </div>
              )}

              {/* 3. BINANCE PAY (USDT) */}
              {paymentMethod === 'binance' && (
                <div className="space-y-3 rounded-2xl border border-sand bg-ivory/80 p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sand bg-surface px-3.5 py-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-warm-gray">
                      Monto a transferir
                    </span>
                    <span className="text-base font-bold tabular-nums text-walnut">
                      {formatUSD(subtotalUsd)} USDT
                    </span>
                  </div>
                  <div className="space-y-2">
                    <CopyRow
                      label="Binance Pay ID"
                      value={restaurantConfig.payments.binance.payId}
                    />
                    <CopyRow
                      label="Correo Binance"
                      value={restaurantConfig.payments.binance.email}
                    />
                  </div>
                  <p className="text-xs text-warm-gray">
                    {restaurantConfig.payments.binance.note}
                  </p>
                </div>
              )}

              {/* 4. EFECTIVO ($) */}
              {paymentMethod === 'cash' && (
                <div className="space-y-3 rounded-2xl border border-sand bg-ivory/80 p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sand bg-surface px-3.5 py-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-warm-gray">
                      Monto a pagar en efectivo
                    </span>
                    <span className="text-base font-bold tabular-nums text-walnut">
                      {formatUSD(subtotalUsd)}
                    </span>
                  </div>
                  <div>
                    <label
                      htmlFor="cash-bill-input"
                      className="mb-1 block text-xs font-semibold text-charcoal"
                    >
                      ¿Con qué billete pagas?{' '}
                      <span className="font-normal text-warm-gray">
                        (Para llevar vuelto · opcional)
                      </span>
                    </label>
                    <input
                      id="cash-bill-input"
                      type="text"
                      value={cashBill}
                      onChange={(e) => setCashBill(e.target.value)}
                      placeholder="Ej. Billete de $50, monto exacto..."
                      className="w-full rounded-xl border border-sand bg-surface px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/60 focus:border-cedar"
                    />
                  </div>
                </div>
              )}

              {/* VALIDACIÓN OBLIGATORIA PARA PAGOS DIGITALES (4 DÍGITOS + COMPROBANTE) */}
              {isDigitalPayment && (
                <div className="space-y-4 rounded-2xl border border-cedar/30 bg-surface p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-walnut">
                      Verificación de pago
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isPaymentValid
                          ? 'bg-mexicana-light text-mexicana'
                          : 'bg-cedar-light text-cedar'
                      }`}
                    >
                      {isPaymentValid ? 'Completo' : 'Obligatorio'}
                    </span>
                  </div>

                  {/* 1. Últimos 4 dígitos de referencia */}
                  <div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <label
                        htmlFor="ref-last-4"
                        className="text-xs font-semibold text-charcoal"
                      >
                        Últimos 4 dígitos de la transferencia / referencia *
                      </label>
                      <span
                        className={`text-[11px] font-semibold tabular-nums ${
                          referenceLast4.length === 4
                            ? 'text-mexicana'
                            : 'text-warm-gray'
                        }`}
                      >
                        {referenceLast4.length}/4
                      </span>
                    </div>
                    <input
                      id="ref-last-4"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={referenceLast4}
                      onChange={(e) => {
                        setReferenceLast4(
                          e.target.value.replace(/\D/g, '').slice(0, 4)
                        );
                        setErrorMsg('');
                      }}
                      placeholder="Ej. 4829"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-3.5 py-2.5 font-mono text-sm tracking-[0.25em] text-charcoal placeholder:font-sans placeholder:tracking-normal placeholder:text-warm-gray/60 focus:border-cedar focus:bg-surface"
                    />
                  </div>

                  {/* 2. Cargar comprobante de pago (imagen con preview) */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-charcoal">
                      Cargar comprobante de pago *
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleReceiptChange}
                      className="sr-only"
                      id="payment-receipt-upload"
                    />

                    {!receiptPreviewUrl ? (
                      <label
                        htmlFor="payment-receipt-upload"
                        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-cedar/45 bg-ivory/75 px-4 py-5 text-center transition-colors hover:border-cedar hover:bg-cedar-light/45"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-cedar shadow-sm border border-sand">
                          <Upload className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-walnut sm:text-sm">
                            Toca para subir tu captura de pago
                          </p>
                          <p className="mt-0.5 text-[11px] text-warm-gray">
                            PNG, JPG o captura desde tu teléfono
                          </p>
                        </div>
                      </label>
                    ) : (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-3 rounded-2xl border border-sand bg-ivory/80 p-3">
                          <img
                            src={receiptPreviewUrl}
                            alt="Vista previa del comprobante de pago"
                            className="h-16 w-16 shrink-0 rounded-xl border border-sand object-cover sm:h-20 sm:w-20"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-walnut sm:text-sm">
                              {receiptFile?.name || 'Comprobante cargado'}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-mexicana">
                              Captura lista para enviar
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="inline-flex items-center gap-1 rounded-full border border-sand bg-surface px-2.5 py-1 text-[11px] font-semibold text-walnut transition-colors hover:border-cedar hover:bg-cedar-light/50"
                              >
                                <RefreshCw className="h-3 w-3" />
                                <span>Cambiar</span>
                              </button>
                              <button
                                type="button"
                                onClick={handleRemoveReceipt}
                                className="inline-flex items-center gap-1 rounded-full border border-sand bg-surface px-2.5 py-1 text-[11px] font-semibold text-italiana transition-colors hover:border-italiana/40 hover:bg-italiana-light"
                              >
                                <Trash2 className="h-3 w-3" />
                                <span>Quitar</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        <p className="rounded-xl border border-cedar/25 bg-cedar-light/60 px-3 py-2 text-[11px] leading-relaxed text-walnut">
                          Al abrirse WhatsApp, recuerda adjuntar esta captura en el
                          chat para confirmar tu pago.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* Error Alert */}
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-italiana/30 bg-italiana-light px-4 py-3 text-xs font-medium text-italiana"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Sticky Submit Footer */}
          <div className="border-t border-sand bg-surface px-4 py-4 sm:px-6">
            <button
              type="submit"
              disabled={!canSubmit}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-walnut py-3.5 text-sm font-semibold text-surface shadow-soft transition-all hover:bg-walnut-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-sand disabled:text-warm-gray disabled:shadow-none"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {!isCustomerValid
                  ? 'Completa tus datos de entrega'
                  : !isPaymentValid
                  ? 'Ingresa los 4 dígitos y sube el comprobante'
                  : `Enviar Pedido por WhatsApp (${
                      paymentMethod === 'pago_movil'
                        ? formatBS(subtotalBs)
                        : formatUSD(subtotalUsd)
                    })`}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
