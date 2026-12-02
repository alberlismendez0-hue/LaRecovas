import React from 'react';
import { Instagram, MapPin, Clock, MessageCircle } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';

export default function Footer() {
  return (
    <footer className="border-t border-sand bg-surface pb-24 text-charcoal md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {/* Brand Column */}
          <div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-walnut">
              {restaurantConfig.name}
            </span>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-warm-gray">
              Dos cocinas independientes —{' '}
              <span className="font-medium text-charcoal">Cucina Italiana</span> y{' '}
              <span className="font-medium text-charcoal">Cocina Mexicana</span> —
              bajo un mismo techo.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={restaurantConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-sand bg-ivory px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-gold hover:bg-gold-light/60"
              >
                <Instagram className="h-3.5 w-3.5 text-gold-dark" />
                {restaurantConfig.instagramHandle}
              </a>
              <a
                href={`https://wa.me/${restaurantConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-gold hover:bg-gold-light/60"
              >
                <MessageCircle className="h-3.5 w-3.5 text-mexicana" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Schedule & Hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Horario de Atención
            </h3>
            <div className="mt-3 flex items-start gap-2.5 text-sm text-warm-gray">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <div>
                <p className="font-medium text-charcoal">
                  {restaurantConfig.schedule.label}
                </p>
                <p className="mt-1 text-xs">
                  Delivery ({restaurantConfig.delivery.estimatedTime}) y retiro en el
                  restaurante ({restaurantConfig.pickup.estimatedTime}).
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Ubicación
            </h3>
            <div className="mt-3 flex items-start gap-2.5 text-sm text-warm-gray">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <div>
                <p className="font-medium text-charcoal">
                  {restaurantConfig.location.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  {restaurantConfig.location.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-sand/80 pt-6 text-xs text-warm-gray sm:flex-row">
          <p>
            © {new Date().getFullYear()} {restaurantConfig.name}. Todos los derechos
            reservados.
          </p>
          <p className="font-medium tracking-wide text-charcoal/75">
            {restaurantConfig.legalNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
