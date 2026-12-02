import React from 'react';
import ProductImage from './ProductImage';
import { restaurantConfig } from '../config/restaurantConfig';

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="relative overflow-hidden rounded-2xl border border-sand bg-charcoal sm:rounded-3xl">
        {/* Atmospheric Courtyard Photography */}
        <div className="absolute inset-0">
          <ProductImage
            src="/images/hero-patio.jpg"
            alt="Patio gastronómico de La Recova's"
            variant="hero"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1714]/85 via-[#1A1714]/60 to-[#1A1714]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1714]/70 via-transparent to-transparent" />
        </div>

        {/* Clean Editorial Content */}
        <div className="relative z-10 flex flex-col justify-end px-6 py-8 sm:px-10 sm:py-11">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E9D7BC]">
            Italiana · Mexicana
          </p>

          <h1 className="mt-2 max-w-xl font-serif text-3xl font-medium leading-[1.12] tracking-tight text-[#FAF7F2] sm:text-[40px]">
            Dos cocinas, una misma casa
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#EFEAE2]/90">
            Combina platos de nuestra{' '}
            <span className="font-medium text-white">Cucina Italiana</span> y{' '}
            <span className="font-medium text-white">Cocina Mexicana</span> en un
            solo pedido para Delivery o Pickup.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/15 pt-4 text-xs text-[#EFEAE2]/85">
            <span>Delivery · {restaurantConfig.delivery.estimatedTime}</span>
            <span className="text-white/30" aria-hidden="true">
              /
            </span>
            <span>Pickup · {restaurantConfig.pickup.estimatedTime}</span>
            <span className="hidden text-white/30 sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden tabular-nums sm:inline">
              Tasa BCV: Bs. {restaurantConfig.bcvRate.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
