import React from 'react';
import { SearchX, ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { KITCHENS } from '../data/menuData';

export default function MenuSection({
  activeKitchen,
  categories,
  searchQuery,
  otherKitchenMatchCount,
  onSwitchKitchen,
  onClearSearch,
  onSelectProduct,
  onQuickAdd,
}) {
  const isItaliana = activeKitchen === 'italiana';
  const otherKitchenId = isItaliana ? 'mexicana' : 'italiana';
  const otherKitchen = KITCHENS[otherKitchenId];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = categories
    .map((category) => {
      if (!normalizedQuery) return category;
      const matchedItems = category.items.filter(
        (item) =>
          item.name.toLowerCase().includes(normalizedQuery) ||
          (item.description &&
            item.description.toLowerCase().includes(normalizedQuery)) ||
          category.name.toLowerCase().includes(normalizedQuery)
      );
      return { ...category, items: matchedItems };
    })
    .filter((category) => category.items.length > 0);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-32 pt-4 sm:px-6 sm:pt-6 md:pb-16">
      {/* Cross-kitchen search hint */}
      {normalizedQuery && otherKitchenMatchCount > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cedar/30 bg-cedar-light/80 px-4 py-3 text-xs sm:text-sm">
          <p className="text-charcoal">
            También hay{' '}
            <strong className="font-semibold text-walnut">
              {otherKitchenMatchCount}{' '}
              {otherKitchenMatchCount === 1 ? 'plato' : 'platos'}
            </strong>{' '}
            en <span className="font-semibold text-walnut">{otherKitchen.name}</span> para
            &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => onSwitchKitchen(otherKitchenId)}
            className="inline-flex items-center gap-1.5 rounded-full bg-walnut px-3.5 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-walnut-dark"
          >
            Ver en {otherKitchen.shortName}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {filteredCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-sand bg-surface px-6 py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-sand bg-ivory">
            <SearchX className="h-5 w-5 text-cedar" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-walnut">
            No encontramos platos con &ldquo;{searchQuery}&rdquo;
          </h3>
          <p className="mt-2 max-w-md text-sm text-warm-gray">
            Prueba con otro ingrediente o revisa nuestra otra cocina.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onClearSearch}
              className="rounded-full border border-sand bg-ivory px-4 py-2 text-xs font-semibold text-walnut transition-colors hover:bg-sand-light"
            >
              Limpiar búsqueda
            </button>
            {otherKitchenMatchCount > 0 && (
              <button
                type="button"
                onClick={() => onSwitchKitchen(otherKitchenId)}
                className="inline-flex items-center gap-1.5 rounded-full bg-walnut px-4 py-2 text-xs font-semibold text-surface hover:bg-walnut-dark"
              >
                Ver {otherKitchenMatchCount} en {otherKitchen.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-10 sm:space-y-12">
          {filteredCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-24 animate-fade-in"
            >
              {/* Clean Editorial Category Heading */}
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-sand pb-2.5">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-walnut sm:text-[26px]">
                  {category.name}
                </h2>
                <span className="shrink-0 text-xs font-medium text-warm-gray tabular-nums">
                  {category.items.length}{' '}
                  {category.kitchen === 'bebidas'
                    ? category.items.length === 1
                      ? 'bebida'
                      : 'bebidas'
                    : category.items.length === 1
                    ? 'plato'
                    : 'platos'}
                </span>
              </div>

              {/* 2-Column Boutique Horizontal Cards Grid */}
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:gap-4">
                {category.items.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectProduct}
                    onQuickAdd={onQuickAdd}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
