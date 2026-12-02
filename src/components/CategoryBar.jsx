import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductImage from './ProductImage';
import CornerOrnament from './CornerOrnament';
import { KITCHENS } from '../data/menuData';

export default function CategoryBar({
  activeKitchen,
  categories,
  activeCategoryId,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);

  const isItaliana = activeKitchen === 'italiana';
  const activeRing = isItaliana ? 'ring-italiana' : 'ring-mexicana';
  const activeLabelColor = isItaliana ? 'text-italiana' : 'text-mexicana';

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const overflow = scrollWidth > clientWidth + 2;
    setHasOverflow(overflow);
    setCanScrollLeft(overflow && scrollLeft > 4);
    setCanScrollRight(overflow && scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  // Reset horizontal position cleanly when switching kitchens
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = 0;
    }
    const raf = requestAnimationFrame(updateScrollState);
    return () => cancelAnimationFrame(raf);
  }, [activeKitchen, categories, updateScrollState]);

  // Keep arrows responsive on window or container resize
  useEffect(() => {
    const el = scrollRef.current;
    updateScrollState();
    window.addEventListener('resize', updateScrollState);

    let observer;
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('resize', updateScrollState);
      if (observer) observer.disconnect();
    };
  }, [updateScrollState]);

  const scrollCarousel = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 260,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="Nuestras categorías"
      className="relative mx-auto max-w-6xl overflow-hidden px-4 pb-4 pt-8 sm:px-6 sm:pt-10"
    >
      {/* Subtle Fine-Line Botanical Corner Ornaments */}
      <CornerOrnament
        position="top-left"
        className="absolute left-2 top-3 sm:left-4 sm:top-4"
      />
      <CornerOrnament
        position="top-right"
        className="absolute right-2 top-3 sm:right-4 sm:top-4"
      />

      <div className="relative z-10">
        {/* Centered Editorial Heading + Minimalist Divider */}
        <div className="mb-7 text-center sm:mb-8">
          <h2 className="font-serif text-lg font-semibold uppercase tracking-[0.2em] text-walnut sm:text-xl">
            Nuestras Categorías
          </h2>
          <div
            aria-hidden="true"
            className="mt-2.5 flex items-center justify-center gap-3 text-cedar"
          >
            <span className="h-px w-12 bg-cedar/40 sm:w-16" />
            <span className="text-xs leading-none">✦</span>
            <span className="h-px w-12 bg-cedar/40 sm:w-16" />
          </div>
        </div>

        {/* Single-Row Horizontal Category Carousel with Navigation Arrows */}
        <div className="relative">
          {/* Left Fade & Arrow */}
          {canScrollLeft && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-ivory via-ivory/85 to-transparent sm:w-14"
              />
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Desplazar categorías a la izquierda"
                className="absolute left-0 top-[48px] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-surface text-walnut shadow-soft transition-all duration-200 hover:border-walnut hover:bg-walnut hover:text-surface active:scale-95 sm:top-[56px] sm:h-10 sm:w-10 md:top-[64px]"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </>
          )}

          {/* Right Fade & Arrow */}
          {canScrollRight && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-ivory via-ivory/85 to-transparent sm:w-14"
              />
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Desplazar categorías a la derecha"
                className="absolute right-0 top-[48px] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-surface text-walnut shadow-soft transition-all duration-200 hover:border-walnut hover:bg-walnut hover:text-surface active:scale-95 sm:top-[56px] sm:h-10 sm:w-10 md:top-[64px]"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </>
          )}

          {/* Strictly Single-Row Flex Track (Never Wraps) */}
          <nav
            ref={scrollRef}
            onScroll={updateScrollState}
            aria-label="Categorías del menú"
            className={`no-scrollbar flex flex-nowrap items-start gap-6 overflow-x-auto scroll-smooth px-2 py-2 ${
              hasOverflow ? 'justify-start sm:px-6' : 'justify-center'
            }`}
          >
            {categories.map((category) => {
              const isActive = activeCategoryId === category.id;
              const fallbackImg = KITCHENS[category.kitchen]?.placeholderImage;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="group flex w-[88px] shrink-0 flex-col items-center focus:outline-none sm:w-[104px] md:w-[116px]"
                >
                  <div
                    className={`h-20 w-20 overflow-hidden rounded-full shadow-md ring-2 ring-offset-2 ring-offset-ivory transition-all duration-300 group-hover:scale-105 sm:h-24 sm:w-24 md:h-28 md:w-28 ${
                      isActive
                        ? activeRing
                        : 'ring-sand group-hover:ring-cedar'
                    }`}
                  >
                    <ProductImage
                      src={category.image}
                      fallbackSrc={fallbackImg}
                      alt={category.name}
                      kitchen={category.kitchen}
                      variant="thumb"
                      className="h-full w-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <span
                    className={`mt-3 text-center text-xs font-semibold leading-snug transition-colors duration-200 sm:text-[13px] ${
                      isActive
                        ? activeLabelColor
                        : 'text-charcoal group-hover:text-cedar'
                    }`}
                  >
                    {category.shortName || category.name}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Clean Centered Dish Search Input Underneath */}
        <div className="mx-auto mt-6 max-w-md sm:mt-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cedar" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar plato o ingrediente..."
              className="w-full rounded-full border border-sand bg-surface py-2.5 pl-10 pr-10 text-sm text-charcoal shadow-card placeholder:text-warm-gray/70 transition-colors focus:border-cedar"
              aria-label="Buscar platos en el menú"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-warm-gray hover:bg-sand-light hover:text-walnut"
                aria-label="Limpiar búsqueda"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
