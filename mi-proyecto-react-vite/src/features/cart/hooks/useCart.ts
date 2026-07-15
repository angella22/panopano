/**
 * Hook personalizado para usar el carrito
 * Responsabilidad: Facilitar acceso al store, esconder implementación de Zustand
 */

import { useCallback } from 'react';
import { useCartStore } from '../store/cartStore';
import type { CartItem } from '../types';

/**
 * Hook para acceder al carrito
 * Proporciona métodos con semántica clara para el dominio del negocio
 */
export function useCart() {
  // Suscripciones selectivas para optimizar renders
  const items = useCartStore((state) => state.items);
  const getTotal = useCartStore((state) => state.getTotal);
  const getTotalQuantity = useCartStore((state) => state.getTotalQuantity);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  // Métodos envueltos para casos de uso específicos
  const addProductToCart = useCallback(
    (product: Omit<CartItem, 'quantity'>) => {
      addItem(product);
    },
    [addItem]
  );

  const removeProductFromCart = useCallback(
    (productId: string) => {
      removeItem(productId);
    },
    [removeItem]
  );

  const setProductQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(productId);
      } else {
        updateQuantity(productId, quantity);
      }
    },
    [updateQuantity, removeItem]
  );

  const isEmpty = items.length === 0;

  return {
    // Estado
    items,
    isEmpty,

    // Cálculos
    total: getTotal(),
    totalQuantity: getTotalQuantity(),

    // Acciones
    addProduct: addProductToCart,
    removeProduct: removeProductFromCart,
    updateProductQuantity: setProductQuantity,
    clear: clearCart,
  };
}
