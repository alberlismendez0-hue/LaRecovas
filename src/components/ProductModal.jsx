import React, { useEffect, useMemo, useState } from 'react';
import { X, Minus, Plus, Check, AlertCircle, CupSoda } from 'lucide-react';
import ProductImage from './ProductImage';
import { getDrinkItems, KITCHENS, SODA_FLAVORS } from '../data/menuData';
import { formatBS, formatUSD, usdToBs } from '../utils/whatsappFormatter';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose, onAdded }) {
  const { addItem } = useCart();

  const drinkOptions = useMemo(() => getDrinkItems(), []);

  const [selectedSize, setSelectedSize] = useState(
    product?.sizes ? product.sizes[0] : null
  );
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedDrink, setSelectedDrink] = useState(null);
  const [selectedDrinkFlavor, setSelectedDrinkFlavor] = useState('');
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes ? product.sizes[0] : null);
    setSelectedOptions({});
    setSelectedDrink(null);
    setSelectedDrinkFlavor('');
    setNotes('');
    setQuantity(1);
    setValidationError('');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isItaliana = product.kitchen === 'italiana';
  const isDrink = Boolean(product.isDrink || product.kitchen === 'bebidas');
  const kitchenInfo = KITCHENS[product.kitchen];

  const unitPrice = selectedSize ? selectedSize.price : product.price;
  const drinkAddonPrice = !isDrink && selectedDrink ? selectedDrink.price : 0;
  const totalUsd = unitPrice * quantity + drinkAddonPrice;
  const totalBs = usdToBs(totalUsd);

  const missingRequiredGroup = product.customizations?.find(
    (group) => group.required && !selectedOptions[group.label]
  );
  const isMissingDrinkFlavor =
    !isDrink && Boolean(selectedDrink) && !selectedDrinkFlavor;

  const isSubmitDisabled =
    (product.isPizza && !selectedSize) ||
    Boolean(missingRequiredGroup) ||
    isMissingDrinkFlavor;

  const accentBg = isDrink
    ? 'bg-walnut hover:bg-walnut-dark'
    : isItaliana
    ? 'bg-italiana hover:bg-italiana-dark'
    : 'bg-mexicana hover:bg-mexicana-dark';

  const accentRing = isDrink
    ? 'border-walnut bg-walnut-light text-walnut'
    : isItaliana
    ? 'border-italiana bg-italiana-light/60 text-italiana'
    : 'border-mexicana bg-mexicana-light/70 text-mexicana';

  const accentDot = isDrink
    ? 'bg-walnut'
    : isItaliana
    ? 'bg-italiana'
    : 'bg-mexicana';

  const activePillClasses = isDrink
    ? 'border-walnut bg-walnut text-surface shadow-sm'
    : isItaliana
    ? 'border-italiana bg-italiana text-surface shadow-sm'
    : 'border-mexicana bg-mexicana text-surface shadow-sm';

  const handleOptionSelect = (groupLabel, optionValue) => {
    setSelectedOptions((prev) => ({ ...prev, [groupLabel]: optionValue }));
    setValidationError('');
  };

  const handleDrinkToggle = (drinkItem) => {
    if (selectedDrink?.id === drinkItem.id) {
      setSelectedDrink(null);
      setSelectedDrinkFlavor('');
    } else {
      setSelectedDrink(drinkItem);
    }
    setValidationError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (product.isPizza && !selectedSize) {
      setValidationError('Por favor selecciona el tamaño de tu pizza.');
      return;
    }

    if (missingRequiredGroup) {
      setValidationError(
        `Por favor selecciona una opción en "${missingRequiredGroup.label}".`
      );
      return;
    }

    if (isMissingDrinkFlavor) {
      setValidationError('Elige el sabor de tu refresco para continuar.');
      return;
    }

    addItem({
      product,
      selectedSize,
      selectedOptions,
      notes,
      quantity,
    });

    // Si eligió bebida acompañante, se agrega como ítem independiente en categoría Bebidas
    if (!isDrink && selectedDrink && selectedDrinkFlavor) {
      addItem({
        product: selectedDrink,
        selectedSize: null,
        selectedOptions: { Sabor: selectedDrinkFlavor },
        notes: '',
        quantity: 1,
      });
    }

    if (onAdded) {
      if (isDrink && selectedOptions.Sabor) {
        onAdded(`${product.name} (${selectedOptions.Sabor})`);
      } else if (!isDrink && selectedDrink && selectedDrinkFlavor) {
        onAdded(`${product.name} + ${selectedDrink.shortLabel || selectedDrink.name} (${selectedDrinkFlavor})`);
      } else {
        onAdded(product.name);
      }
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/55 p-0 backdrop-blur-[3px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-lg animate-slide-up flex-col overflow-hidden rounded-t-3xl border border-sand bg-ivory shadow-elevated sm:rounded-3xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-charcoal shadow-sm backdrop-blur-sm transition-colors hover:bg-surface"
          aria-label="Cerrar detalle del producto"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Scrollable Content */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {/* Hero Image */}
            <div className="relative h-52 w-full sm:h-56">
              <ProductImage
                src={product.image}
                fallbackSrc={kitchenInfo?.placeholderImage}
                alt={product.name}
                kitchen={product.kitchen}
                variant="modal"
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-surface/92 px-3 py-1 text-[11px] font-semibold text-walnut shadow-sm backdrop-blur-sm">
                  {kitchenInfo?.name}
                </span>
                {product.featured && (
                  <span className="inline-flex items-center rounded-full bg-walnut/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F5E4C8]">
                    De la casa
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* Title & Description */}
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h2
                    id="product-modal-title"
                    className="font-serif text-2xl font-semibold leading-tight text-walnut"
                  >
                    {product.name}
                  </h2>
                  <div className="shrink-0 text-right">
                    <span className="text-lg font-bold tabular-nums text-cedar">
                      {formatUSD(unitPrice)}
                    </span>
                    <p className="text-[11px] tabular-nums text-warm-gray">
                      ≈ {formatBS(usdToBs(unitPrice))}
                    </p>
                  </div>
                </div>
                {product.description && (
                  <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                    {product.description}
                  </p>
                )}
              </div>

              {/* Mandatory Pizza Size Selector */}
              {product.isPizza && product.sizes && (
                <div className="rounded-2xl border border-sand bg-surface p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-walnut">
                      Elige el tamaño
                    </span>
                    <span className="rounded-full bg-cedar-light px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cedar">
                      Obligatorio
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {product.sizes.map((size) => {
                      const isSelected = selectedSize?.id === size.id;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setValidationError('');
                          }}
                          className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                            isSelected
                              ? accentRing
                              : 'border-sand bg-ivory/60 text-charcoal hover:border-cedar/50'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="text-sm font-semibold">
                              {size.label}
                            </span>
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                isSelected
                                  ? `${accentDot} border-transparent text-surface`
                                  : 'border-warm-gray/40'
                              }`}
                            >
                              {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                            </span>
                          </div>
                          <span className="mt-1 text-sm font-bold tabular-nums text-charcoal">
                            {formatUSD(size.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Mandatory / Optional Customization Groups */}
              {product.customizations &&
                product.customizations.map((group) => {
                  const chosen = selectedOptions[group.label];
                  const isPills = group.displayStyle === 'pills';

                  return (
                    <div
                      key={group.id}
                      className="rounded-2xl border border-sand bg-surface p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-walnut">
                          {isPills
                            ? `Elige tu ${group.label.toLowerCase()}`
                            : group.label}
                        </span>
                        {group.required && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              chosen
                                ? 'bg-mexicana-light text-mexicana'
                                : 'bg-cedar-light text-cedar'
                            }`}
                          >
                            {chosen ? 'Seleccionado' : 'Obligatorio'}
                          </span>
                        )}
                      </div>

                      {isPills ? (
                        <div className="flex flex-wrap gap-2">
                          {group.options.map((opt) => {
                            const isSelected = chosen === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleOptionSelect(group.label, opt)}
                                aria-pressed={isSelected}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
                                  isSelected
                                    ? activePillClasses
                                    : 'border-sand bg-ivory text-charcoal hover:border-cedar hover:bg-cedar-light/50'
                                }`}
                              >
                                {isSelected && (
                                  <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                                )}
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {group.options.map((opt) => {
                            const isSelected = chosen === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleOptionSelect(group.label, opt)}
                                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all sm:text-sm ${
                                  isSelected
                                    ? accentRing
                                    : 'border-sand bg-ivory/60 text-charcoal hover:border-cedar/50'
                                }`}
                              >
                                <span>{opt}</span>
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                    isSelected
                                      ? `${accentDot} border-transparent text-surface`
                                      : 'border-warm-gray/40'
                                  }`}
                                >
                                  {isSelected && (
                                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

              {/* Optional Companion Soda Section (Only for food dishes, not Bebidas) */}
              {!isDrink && drinkOptions.length > 0 && (
                <div className="rounded-2xl border border-sand bg-surface p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-walnut">
                      <CupSoda className="h-4 w-4 text-cedar" />
                      <span>¿Acompañar con un refresco?</span>
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        selectedDrink && selectedDrinkFlavor
                          ? 'bg-mexicana-light text-mexicana'
                          : isMissingDrinkFlavor
                          ? 'bg-italiana-light text-italiana'
                          : 'bg-cedar-light text-cedar'
                      }`}
                    >
                      {selectedDrink && selectedDrinkFlavor
                        ? 'Añadido'
                        : isMissingDrinkFlavor
                        ? 'Elige sabor'
                        : 'Opcional'}
                    </span>
                  </div>

                  {/* Step 1: Compact Presentation Pills */}
                  <div className="flex flex-wrap gap-2">
                    {drinkOptions.map((drink) => {
                      const isSelected = selectedDrink?.id === drink.id;
                      return (
                        <button
                          key={drink.id}
                          type="button"
                          onClick={() => handleDrinkToggle(drink)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-all active:scale-95 ${
                            isSelected
                              ? 'border-walnut bg-walnut text-surface shadow-sm'
                              : 'border-sand bg-ivory text-charcoal hover:border-cedar hover:bg-cedar-light/50'
                          }`}
                        >
                          {isSelected && (
                            <Check className="h-3 w-3 stroke-[2.75]" />
                          )}
                          <span>
                            {drink.shortLabel || drink.name} (+{formatUSD(drink.price)})
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 2: Flavor Pills (Appears smoothly once a presentation is chosen) */}
                  {selectedDrink && (
                    <div className="mt-3.5 animate-fade-in border-t border-sand/80 pt-3.5">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-walnut">
                          Sabor ({selectedDrink.name})
                        </span>
                        {!selectedDrinkFlavor && (
                          <span className="text-[11px] font-medium text-cedar">
                            Elige el sabor de tu refresco
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {SODA_FLAVORS.map((flavor) => {
                          const isFlavorSelected = selectedDrinkFlavor === flavor;
                          return (
                            <button
                              key={flavor}
                              type="button"
                              onClick={() => {
                                setSelectedDrinkFlavor(flavor);
                                setValidationError('');
                              }}
                              aria-pressed={isFlavorSelected}
                              className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                                isFlavorSelected
                                  ? 'border-cedar bg-cedar text-surface shadow-sm'
                                  : 'border-sand bg-ivory/75 text-charcoal hover:border-cedar hover:bg-cedar-light/50'
                              }`}
                            >
                              {isFlavorSelected && (
                                <Check className="h-3 w-3 stroke-[2.75]" />
                              )}
                              <span>{flavor}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Kitchen / Service Notes */}
              <div>
                <label
                  htmlFor="kitchen-notes"
                  className="mb-1.5 block text-sm font-semibold text-walnut"
                >
                  {isDrink ? 'Notas para tu bebida' : 'Notas para cocina'}{' '}
                  <span className="font-normal text-warm-gray">(opcional)</span>
                </label>
                <textarea
                  id="kitchen-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  maxLength={180}
                  placeholder={
                    isDrink
                      ? 'Ej. Con hielo, natural / sin enfriar, vasos adicionales...'
                      : 'Ej. sin cebolla, salsa aparte, término de la carne...'
                  }
                  className="w-full resize-none rounded-xl border border-sand bg-surface px-3.5 py-2.5 text-sm text-charcoal placeholder:text-warm-gray/65 focus:border-cedar"
                />
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-italiana/30 bg-italiana-light px-3.5 py-2.5 text-xs font-medium text-italiana"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="border-t border-sand bg-surface px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              {/* Quantity Stepper */}
              <div className="flex items-center rounded-full border border-sand bg-ivory p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand-light disabled:opacity-35"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[28px] text-center text-sm font-bold tabular-nums text-charcoal">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand-light"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add to Order CTA */}
              <button
                type="submit"
                disabled={isSubmitDisabled}
                className={`flex flex-1 flex-col items-center justify-center rounded-full px-5 py-2.5 text-surface shadow-soft transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-sand disabled:text-warm-gray disabled:shadow-none ${accentBg}`}
              >
                <span className="text-sm font-semibold tabular-nums">
                  {isMissingDrinkFlavor
                    ? 'Elige el sabor de tu refresco'
                    : isSubmitDisabled && isDrink
                    ? 'Elige un sabor para agregar'
                    : isSubmitDisabled
                    ? 'Completa las opciones requeridas'
                    : `Agregar al pedido — ${formatUSD(totalUsd)}`}
                </span>
                {!isSubmitDisabled && (
                  <span className="text-[10px] tabular-nums text-surface/80">
                    ≈ {formatBS(totalBs)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
