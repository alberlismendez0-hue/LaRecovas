import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { restaurantConfig } from '../config/restaurantConfig';
import { usdToBs } from '../utils/whatsappFormatter';

const STORAGE_KEY = 'la_recovas_cart_v1';

const CartContext = createContext(null);

export function buildCartItemKey(item) {
  const sizeId = item.selectedSize?.id || 'default';
  const optionsSignature = item.selectedOptions
    ? Object.entries(item.selectedOptions)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}:${v}`)
        .join('|')
    : '';
  const notesSignature = (item.notes || '').trim().toLowerCase();
  return `${item.id}__${sizeId}__${optionsSignature}__${notesSignature}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [lastAddedAt, setLastAddedAt] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const addItem = ({
    product,
    selectedSize = null,
    selectedOptions = {},
    notes = '',
    quantity = 1,
  }) => {
    const unitPrice = selectedSize ? selectedSize.price : product.price;
    const newItem = {
      id: product.id,
      name: product.name,
      kitchen: product.kitchen,
      image: product.image,
      unitPrice,
      selectedSize,
      selectedOptions,
      notes: notes.trim(),
      quantity,
    };

    const cartKey = buildCartItemKey(newItem);

    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartKey === cartKey);
      if (existingIndex !== -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...newItem, cartKey }];
    });

    setLastAddedAt(Date.now());
  };

  const updateQuantity = (cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  /**
   * Decrementa 1 unidad de un producto simple directamente desde su tarjeta:
   * prioriza la variante por defecto (sin notas), o el último registro de ese producto.
   */
  const decrementProduct = (productId) => {
    setItems((prev) => {
      const defaultKey = `${productId}__default____`;
      let targetIndex = prev.findIndex((i) => i.cartKey === defaultKey);
      if (targetIndex === -1) {
        for (let idx = prev.length - 1; idx >= 0; idx -= 1) {
          if (prev[idx].id === productId) {
            targetIndex = idx;
            break;
          }
        }
      }
      if (targetIndex === -1) return prev;
      return prev
        .map((item, idx) =>
          idx === targetIndex ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const removeItem = (cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
  };

  const summary = useMemo(() => {
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotalUsd = items.reduce(
      (acc, item) => acc + item.unitPrice * item.quantity,
      0
    );
    const subtotalBs = usdToBs(subtotalUsd, restaurantConfig.bcvRate);
    const italianaCount = items
      .filter((i) => i.kitchen === 'italiana')
      .reduce((acc, i) => acc + i.quantity, 0);
    const mexicanaCount = items
      .filter((i) => i.kitchen === 'mexicana')
      .reduce((acc, i) => acc + i.quantity, 0);
    const bebidasCount = items
      .filter((i) => i.kitchen === 'bebidas')
      .reduce((acc, i) => acc + i.quantity, 0);

    const quantityByProductId = items.reduce((acc, item) => {
      acc[item.id] = (acc[item.id] || 0) + item.quantity;
      return acc;
    }, {});

    return {
      itemCount,
      subtotalUsd,
      subtotalBs,
      italianaCount,
      mexicanaCount,
      bebidasCount,
      quantityByProductId,
    };
  }, [items]);

  const value = {
    items,
    addItem,
    updateQuantity,
    decrementProduct,
    removeItem,
    clearCart,
    lastAddedAt,
    ...summary,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return ctx;
}
