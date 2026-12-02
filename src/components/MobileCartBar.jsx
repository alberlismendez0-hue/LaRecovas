import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatBS, formatUSD } from '../utils/whatsappFormatter';

export default function MobileCartBar({ onOpenCart }) {
  const { itemCount, subtotalUsd, subtotalBs } = useCart();

  if (itemCount === 0) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-30 md:hidden">
      <button
        type="button"
        onClick={onOpenCart}
        className="flex w-full items-center justify-between rounded-2xl border border-surface/10 bg-walnut px-4 py-3.5 text-surface shadow-elevated transition-colors duration-200 hover:bg-walnut-dark active:scale-[0.98]"
        aria-label={`Ver carrito con ${itemCount} platos`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface/15 text-sm font-bold tabular-nums text-surface">
            {itemCount}
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold leading-tight text-surface">
              Ver mi pedido
            </p>
            <p className="text-[11px] tabular-nums text-surface/80">
              ≈ {formatBS(subtotalBs)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-base font-bold tabular-nums text-surface">
            {formatUSD(subtotalUsd)}
          </span>
          <ChevronRight className="h-4 w-4 text-surface/80" />
        </div>
      </button>
    </div>
  );
}
