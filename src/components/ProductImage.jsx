import React, { useEffect, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

/**
 * Componente de imagen con soporte para placeholders locales en /images/
 * y fallback editorial sobrio en caso de que la fotografía aún no exista.
 */
export default function ProductImage({
  src,
  fallbackSrc = null,
  alt = '',
  kitchen = 'italiana',
  className = '',
  imgClassName = '',
  variant = 'card', // 'card' | 'modal' | 'hero' | 'thumb'
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || null);
  const [failed, setFailed] = useState(!src && !fallbackSrc);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc || null);
    setFailed(!src && !fallbackSrc);
    setLoaded(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setLoaded(false);
    } else {
      setFailed(true);
    }
  };

  const isItaliana = kitchen === 'italiana';
  const isBebidas = kitchen === 'bebidas';
  const fallbackBg = isBebidas
    ? 'bg-cedar-light'
    : isItaliana
    ? 'bg-[#F5EEEB]'
    : 'bg-[#ECF2EF]';
  const accentText = isBebidas
    ? 'text-cedar/75'
    : isItaliana
    ? 'text-italiana/70'
    : 'text-mexicana/70';
  const kitchenLabel = isBebidas
    ? 'Bebidas'
    : isItaliana
    ? 'Cucina Italiana'
    : 'Cocina Mexicana';

  if (failed || !currentSrc) {
    if (variant === 'hero') {
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#2B2520] via-[#3A3028] to-[#1F1B18] ${className}`}
          aria-label={alt}
        />
      );
    }

    if (variant === 'thumb' || variant === 'card') {
      return (
        <div
          className={`flex flex-col items-center justify-center ${fallbackBg} p-2 text-center ${className}`}
          aria-label={alt}
        >
          <UtensilsCrossed className={`h-4 w-4 ${accentText}`} />
          <span className="mt-1.5 font-serif text-[10px] leading-tight text-warm-gray line-clamp-2">
            {alt || "La Recova's"}
          </span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center ${fallbackBg} px-6 text-center ${className}`}
        aria-label={alt}
      >
        <UtensilsCrossed className={`mb-2 h-5 w-5 ${accentText}`} />
        <span className="font-serif text-base font-medium text-charcoal/85">
          {alt || "La Recova's"}
        </span>
        <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-warm-gray">
          {kitchenLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-sand-light ${className}`}>
      {!loaded && <div className={`absolute inset-0 animate-pulse ${fallbackBg}`} />}
      <img
        src={currentSrc}
        alt={alt}
        loading={variant === 'hero' ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
