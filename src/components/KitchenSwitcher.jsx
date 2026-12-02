import React from 'react';
import { KITCHENS } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function KitchenSwitcher({ activeKitchen, onSelectKitchen }) {
  const { italianaCount, mexicanaCount } = useCart();

  const tabs = [
    {
      id: 'italiana',
      label: KITCHENS.italiana.name,
      count: italianaCount,
      activeText: 'text-italiana',
      activeLine: 'bg-italiana',
      activeBadge: 'bg-italiana-light text-italiana',
    },
    {
      id: 'mexicana',
      label: KITCHENS.mexicana.name,
      count: mexicanaCount,
      activeText: 'text-mexicana',
      activeLine: 'bg-mexicana',
      activeBadge: 'bg-mexicana-light text-mexicana',
    },
  ];

  return (
    <section
      aria-label="Selector de áreas gastronómicas"
      className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-7"
    >
      <div
        role="tablist"
        aria-label="Seleccionar cocina"
        className="flex items-center justify-center gap-8 border-b border-sand sm:gap-12"
      >
        {tabs.map((tab) => {
          const isActive = activeKitchen === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => onSelectKitchen(tab.id)}
              className={`group relative pb-3.5 transition-colors duration-200 focus:outline-none ${
                isActive
                  ? tab.activeText
                  : 'text-warm-gray hover:text-walnut'
              }`}
            >
              <span className="flex items-center gap-2 font-serif text-xl font-semibold tracking-tight sm:text-[24px]">
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 font-sans text-[11px] font-semibold tabular-nums transition-colors ${
                      isActive
                        ? tab.activeBadge
                        : 'bg-sand-light text-charcoal/80'
                    }`}
                    title={`${tab.count} en tu pedido`}
                  >
                    · {tab.count}
                  </span>
                )}
              </span>

              {/* Architectural Bottom Underline */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-px h-[2.5px] rounded-full transition-all duration-300 ${
                  isActive
                    ? `${tab.activeLine} opacity-100 scale-x-100`
                    : 'bg-cedar/30 opacity-0 scale-x-50 group-hover:opacity-50 group-hover:scale-x-75'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
