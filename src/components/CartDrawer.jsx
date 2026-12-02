import React, { useEffect } from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  UtensilsCrossed,
  CupSoda,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { restaurantConfig } from '../config/restaurantConfig';
import { KITCHENS } from '../data/menuData';
import { formatBS, formatUSD } from '../utils/whatsappFormatter';
import ProductImage from './ProductImage';

export default function CartDrawer({
  isOpen,
  onClose,
  onCheckout,
  onGoToDrinks,
}) {
  const {
    items,
    itemCount,
    subtotalUsd,
    subtotalBs,
    italianaCount,
    mexicanaCount,
    bebidasCount,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const italianaItems = items.filter((i) => i.kitchen === 'italiana');
  const mexicanaItems = items.filter((i) => i.kitchen === 'mexicana');
  const bebidasItems = items.filter((i) => i.kitchen === 'bebidas');

  const kitchenGroups = [
    {
      kitchen: KITCHENS.italiana,
      items: italianaItems,
      badge: 'bg-italiana-light text-italiana border-italiana/20',
    },
    {
      kitchen: KITCHENS.mexicana,
      items: mexicanaItems,
      badge: 'bg-mexicana-light text-mexicana border-mexicana/20',
    },
    {
      kitchen: KITCHENS.bebidas,
      items: bebidasItems,
      badge: 'bg-cedar-light text-walnut border-cedar/25',
    },
  ].filter((g) => g.items.length > 0);

  const shouldSuggestDrinks =
    italianaCount + mexicanaCount > 0 && bebidasCount === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de pedido"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md animate-slide-in-right flex-col border-l border-sand bg-ivory shadow-elevated"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sand bg-surface px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cedar-light text-cedar">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-walnut">
                Tu Pedido
              </h2>
              <p className="text-xs text-warm-gray">
                {itemCount === 0
                  ? 'Carrito vacío'
                  : `${itemCount} ${
                      itemCount === 1
                        ? 'artículo seleccionado'
                        : 'artículos seleccionados'
                    }`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="rounded-full px-2.5 py-1.5 text-xs font-medium text-warm-gray transition-colors hover:bg-sand-light hover:text-italiana"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand-light"
              aria-label="Cerrar carrito"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cart Items Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-sand bg-surface shadow-sm">
                <UtensilsCrossed className="h-7 w-7 text-cedar" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-walnut">
                Tu mesa está esperando
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-warm-gray">
                Explora nuestra{' '}
                <strong className="text-charcoal">Cucina Italiana</strong> y{' '}
                <strong className="text-charcoal">Cocina Mexicana</strong> y
                combina tus platos favoritos en un mismo pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-walnut px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-surface transition-colors hover:bg-walnut-dark"
              >
                Explorar el menú
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {kitchenGroups.map(({ kitchen, items: groupItems, badge }) => (
                <div key={kitchen.id}>
                  {/* Kitchen / Bebidas Group Label */}
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${badge}`}
                    >
                      {kitchen.flag && <span>{kitchen.flag}</span>}
                      <span>{kitchen.name}</span>
                    </span>
                    <span className="text-xs text-warm-gray">
                      {groupItems.reduce((acc, i) => acc + i.quantity, 0)}{' '}
                      {groupItems.reduce((acc, i) => acc + i.quantity, 0) === 1
                        ? 'ítem'
                        : 'ítems'}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {groupItems.map((item) => (
                      <li
                        key={item.cartKey}
                        className="rounded-2xl border border-sand bg-surface p-3.5 shadow-card"
                      >
                        <div className="flex gap-3">
                          <ProductImage
                            src={item.image}
                            fallbackSrc={kitchen.placeholderImage}
                            alt={item.name}
                            kitchen={item.kitchen}
                            variant="thumb"
                            className="h-16 w-16 shrink-0 rounded-xl border border-sand/60"
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-serif text-[15px] font-semibold leading-snug text-walnut">
                                {item.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeItem(item.cartKey)}
                                className="rounded-full p-1 text-warm-gray/75 transition-colors hover:bg-italiana-light hover:text-italiana"
                                aria-label={`Eliminar ${item.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            {/* Size & Customizations */}
                            <div className="mt-1 space-y-0.5 text-xs text-warm-gray">
                              {item.selectedSize && (
                                <p>
                                  Tamaño:{' '}
                                  <span className="font-medium text-charcoal">
                                    {item.selectedSize.label}
                                  </span>
                                </p>
                              )}
                              {item.selectedOptions &&
                                Object.entries(item.selectedOptions).map(
                                  ([label, val]) => (
                                    <p key={label}>
                                      {label}:{' '}
                                      <span className="font-medium text-charcoal">
                                        {val}
                                      </span>
                                    </p>
                                  )
                                )}
                              {item.notes && (
                                <p className="italic text-warm-gray/90">
                                  &ldquo;{item.notes}&rdquo;
                                </p>
                              )}
                            </div>

                            {/* Quantity & Line Subtotal */}
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center rounded-full border border-sand bg-ivory p-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.cartKey, -1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-charcoal hover:bg-sand-light"
                                  aria-label="Disminuir cantidad"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[24px] text-center text-xs font-bold tabular-nums text-charcoal">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.cartKey, 1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-full text-charcoal hover:bg-sand-light"
                                  aria-label="Aumentar cantidad"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <span className="text-sm font-bold tabular-nums text-cedar">
                                {formatUSD(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary & Checkout Footer */}
        {items.length > 0 && (
          <div className="border-t border-sand bg-surface p-5">
            {/* Discreet Drink Upsell Banner */}
            {shouldSuggestDrinks && onGoToDrinks && (
              <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-cedar/25 bg-cedar-light/65 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-cedar shadow-sm">
                    <CupSoda className="h-4 w-4" />
                  </div>
                  <p className="text-xs leading-snug text-charcoal">
                    ¿Deseas acompañar tu pedido con un refresco?
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onGoToDrinks}
                  className="shrink-0 rounded-full border border-walnut/20 bg-surface px-3 py-1.5 text-[11px] font-semibold text-walnut transition-colors hover:bg-walnut hover:text-surface"
                >
                  Ver bebidas
                </button>
              </div>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-warm-gray">Subtotal (USD)</span>
                <span className="text-lg font-bold tabular-nums text-walnut">
                  {formatUSD(subtotalUsd)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-sand/70 bg-ivory px-3 py-2 text-xs">
                <span className="text-warm-gray">
                  Equivalente estimado (BCV {restaurantConfig.bcvRate.toFixed(2)})
                </span>
                <span className="font-semibold tabular-nums text-charcoal">
                  {formatBS(subtotalBs)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-walnut py-3.5 text-sm font-semibold text-surface shadow-soft transition-colors hover:bg-walnut-dark active:scale-[0.98]"
            >
              <span>Continuar al Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
