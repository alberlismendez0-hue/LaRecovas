import React from 'react';
import { Plus, Minus } from 'lucide-react';
import ProductImage from './ProductImage';
import { KITCHENS } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { formatUSD } from '../utils/whatsappFormatter';

export default function ProductCard({ item, onSelect, onQuickAdd }) {
  const { addItem, decrementProduct, quantityByProductId } = useCart();

  const isItaliana = item.kitchen === 'italiana';
  const isDrink = Boolean(item.isDrink || item.kitchen === 'bebidas');
  const fallbackImg = KITCHENS[item.kitchen]?.placeholderImage;
  const inCartQty = quantityByProductId[item.id] || 0;

  const isPizza = Boolean(item.isPizza && item.sizes?.length >= 2);
  const hasRequiredOptions =
    !isPizza &&
    Array.isArray(item.customizations) &&
    item.customizations.length > 0;

  const leftStripeColor = isDrink
    ? 'bg-cedar'
    : isItaliana
    ? 'bg-italiana'
    : 'bg-mexicana';

  const actionOutlineBtn = isDrink
    ? 'border-cedar/30 bg-cedar-light/70 text-walnut hover:bg-walnut hover:border-walnut hover:text-surface'
    : isItaliana
    ? 'border-italiana/25 bg-italiana-light/60 text-italiana hover:bg-italiana hover:text-surface'
    : 'border-mexicana/25 bg-mexicana-light/70 text-mexicana hover:bg-mexicana hover:text-surface';

  const stepperShell = isItaliana
    ? 'border-italiana/30 bg-italiana-light/60 text-italiana'
    : 'border-mexicana/30 bg-mexicana-light/65 text-mexicana';
  const stepperBtnHover = isItaliana
    ? 'hover:bg-italiana hover:text-surface'
    : 'hover:bg-mexicana hover:text-surface';

  const handleDirectAdd = (e) => {
    e.stopPropagation();
    addItem({ product: item, quantity: 1 });
    if (onQuickAdd && inCartQty === 0) {
      onQuickAdd(item.name);
    }
  };

  const handleDirectDecrement = (e) => {
    e.stopPropagation();
    decrementProduct(item.id);
  };

  const handleOpenModal = (e) => {
    e.stopPropagation();
    onSelect(item);
  };

  return (
    <article
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="group relative flex cursor-pointer items-stretch justify-between gap-3.5 overflow-hidden rounded-2xl border border-sand bg-surface p-4 transition-all duration-200 hover:border-cedar/55 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cedar sm:gap-4"
    >
      {/* Subtle active in-cart left edge indicator */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-3 left-0 w-[3px] rounded-r-full transition-opacity duration-200 ${leftStripeColor} ${
          inCartQty > 0 ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Left Column: Details + Didactic Action Row */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-serif text-[16px] font-semibold leading-snug text-walnut sm:text-[17px]">
              {item.name}
            </h3>

            {item.featured && (
              <span className="rounded-md bg-cedar-light px-2 py-0.5 text-[10px] font-semibold tracking-wide text-cedar">
                De la casa
              </span>
            )}

            {isDrink && (
              <span className="rounded-md border border-cedar/25 bg-cedar-light/70 px-2 py-0.5 text-[10px] font-semibold text-cedar">
                Elegir sabor
              </span>
            )}

            {hasRequiredOptions && !isDrink && !item.featured && (
              <span className="rounded-md border border-sand bg-ivory px-2 py-0.5 text-[10px] font-medium text-warm-gray">
                Personalizable
              </span>
            )}
          </div>

          {item.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-warm-gray sm:text-[13px]">
              {item.description}
            </p>
          )}
        </div>

        {/* Bottom Price + Action Row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
          {isPizza ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-2 text-xs tabular-nums sm:text-[13px]">
                <span>
                  <span className="text-warm-gray">Ind.</span>{' '}
                  <strong className="font-semibold text-cedar">
                    {formatUSD(item.sizes[0].price)}
                  </strong>
                </span>
                <span className="text-sand" aria-hidden="true">
                  ·
                </span>
                <span>
                  <span className="text-warm-gray">Med.</span>{' '}
                  <strong className="font-semibold text-cedar">
                    {formatUSD(item.sizes[1].price)}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={handleOpenModal}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 active:scale-95 ${actionOutlineBtn}`}
              >
                <span>Elegir tamaño</span>
                {inCartQty > 0 && (
                  <span className="tabular-nums opacity-85">· {inCartQty}</span>
                )}
              </button>
            </>
          ) : hasRequiredOptions ? (
            <>
              <span className="text-sm font-bold tabular-nums text-cedar sm:text-[15px]">
                {formatUSD(item.price)}
              </span>

              <button
                type="button"
                onClick={handleOpenModal}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 active:scale-95 ${actionOutlineBtn}`}
              >
                <span>{isDrink ? 'Elegir sabor' : 'Personalizar'}</span>
                {inCartQty > 0 && (
                  <span className="tabular-nums opacity-85">· {inCartQty}</span>
                )}
              </button>
            </>
          ) : (
            <>
              <span className="text-sm font-bold tabular-nums text-cedar sm:text-[15px]">
                {formatUSD(item.price)}
              </span>

              {inCartQty > 0 ? (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center gap-1 rounded-full border p-0.5 transition-all duration-200 ${stepperShell}`}
                >
                  <button
                    type="button"
                    onClick={handleDirectDecrement}
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${stepperBtnHover}`}
                    aria-label={`Quitar una unidad de ${item.name}`}
                  >
                    <Minus className="h-3.5 w-3.5 stroke-[2.25]" />
                  </button>
                  <span className="min-w-[22px] text-center text-xs font-bold tabular-nums text-charcoal">
                    {inCartQty}
                  </span>
                  <button
                    type="button"
                    onClick={handleDirectAdd}
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${stepperBtnHover}`}
                    aria-label={`Agregar una unidad más de ${item.name}`}
                  >
                    <Plus className="h-3.5 w-3.5 stroke-[2.25]" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleDirectAdd}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 active:scale-95 ${actionOutlineBtn}`}
                >
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Agregar</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Right Column: Compact Refined Square Thumbnail */}
      <div className="h-24 w-24 shrink-0 self-center overflow-hidden rounded-xl border border-sand sm:h-28 sm:w-28">
        <ProductImage
          src={item.image}
          fallbackSrc={fallbackImg}
          alt={item.name}
          kitchen={item.kitchen}
          variant="card"
          className="h-full w-full"
          imgClassName="transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    </article>
  );
}
