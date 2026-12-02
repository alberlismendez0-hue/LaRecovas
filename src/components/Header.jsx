import React, { useEffect, useState } from 'react';
import { ShoppingBag, Clock } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { useCart } from '../context/CartContext';
import { formatUSD } from '../utils/whatsappFormatter';

function getOpenStatus() {
  const { schedule } = restaurantConfig;
  if (schedule.forceOpenForOrders) {
    return { isOpen: true, label: 'Abierto' };
  }
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isOpen =
    schedule.daysOpen.includes(day) &&
    hour >= schedule.openHour &&
    hour < schedule.closeHour;

  return {
    isOpen,
    label: isOpen ? 'Abierto' : 'Cerrado',
  };
}

export default function Header({ onOpenCart }) {
  const { itemCount, subtotalUsd, lastAddedAt } = useCart();
  const [popping, setPopping] = useState(false);
  const status = getOpenStatus();

  useEffect(() => {
    if (!lastAddedAt) return;
    setPopping(true);
    const timer = setTimeout(() => setPopping(false), 320);
    return () => clearTimeout(timer);
  }, [lastAddedAt]);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Editorial Brand Wordmark in Walnut */}
        <a
          href="#top"
          className="flex flex-col leading-none focus:outline-none"
          aria-label="La Recova's Inicio"
        >
          <span className="font-serif text-[23px] font-semibold tracking-tight text-walnut sm:text-[26px]">
            La Recova&apos;s
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-warm-gray">
            Delivery &amp; Pickup
          </span>
        </a>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Open / Schedule Indicator */}
          <div className="hidden items-center gap-2 rounded-full border border-sand bg-surface px-3.5 py-1.5 text-xs md:flex">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                status.isOpen ? 'bg-mexicana' : 'bg-cedar'
              }`}
            />
            <span className="font-semibold text-charcoal">{status.label}</span>
            <span className="text-sand">|</span>
            <span className="flex items-center gap-1 text-warm-gray">
              <Clock className="h-3.5 w-3.5 text-cedar" />
              {restaurantConfig.schedule.shortLabel}
            </span>
          </div>

          {/* Mobile compact status */}
          <div className="flex items-center gap-1.5 rounded-full border border-sand bg-surface px-2.5 py-1 text-[11px] font-medium text-charcoal md:hidden">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                status.isOpen ? 'bg-mexicana' : 'bg-cedar'
              }`}
            />
            <span>{status.label}</span>
          </div>

          {/* Cart Button — Walnut Wood #4A3222 */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-full bg-walnut px-3.5 py-2 text-sm font-semibold text-surface shadow-sm transition-colors duration-200 hover:bg-walnut-dark active:scale-[0.98] sm:px-4"
            aria-label={`Abrir carrito con ${itemCount} productos`}
          >
            <div className="relative">
              <ShoppingBag className="h-4 w-4 text-surface" />
              {itemCount > 0 && (
                <span
                  className={`absolute -right-2 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-cedar-soft px-1 text-[10px] font-bold text-surface shadow-sm ${
                    popping ? 'animate-badge-pop' : ''
                  }`}
                >
                  {itemCount}
                </span>
              )}
            </div>
            <span className="hidden text-xs font-medium tracking-wide text-surface/85 sm:inline">
              Pedido
            </span>
            <span className="border-l border-surface/20 pl-2 text-xs font-semibold tabular-nums sm:text-sm">
              {formatUSD(subtotalUsd)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
