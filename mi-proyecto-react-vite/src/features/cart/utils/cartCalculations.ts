/**
 * Utilidades para cálculos del carrito
 * Responsabilidad: Funciones puras para lógica de negocio del carrito
 *Reutilizable en checkout, reportes, etc.
 */

import type {CartItem} from '../types';

/**
 *Calcula el subtotal (sin impuestos ni envío)
 */
export function calculateSubtotal(items: CartItem[]):number{
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/**
 *Calcula los impuestos basado en porcentaje
 * @param subtotal - Monto sin impuestos
 * @param taxRate - Porcentaje (ej: 0.19 para 19%)
 */
export function calculateTax(subtotal: number, taxRate: number = 0.19):number{
  return subtotal * taxRate;
}

/**
 * Calcula el total incluyendo impuestos
 */
export function calculateTotal(subtotal: number, taxRate: number = 0.19): number {
  return subtotal + calculateTax(subtotal, taxRate);
}

/**
 * Calcula el costo de envío basado en el subtotal
 * Regla: envío gratis si subtotal > 50, si no 5
 */
export function calculateShipping(subtotal: number, freeShippingThreshold: number = 50): number {
  return subtotal >= freeShippingThreshold ? 0 : 5;
}

/**
 * Calcula el total final con envío e impuestos
 */
export function calculateFinalTotal(
  items: CartItem[],
  options?: {
    taxRate?: number;
    shippingThreshold?: number;
  }
): {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
} {
  const subtotal = calculateSubtotal(items);
  const taxRate = options?.taxRate ?? 0.19;
  const shippingThreshold = options?.shippingThreshold ?? 50;

  const tax = calculateTax(subtotal, taxRate);
  const shipping = calculateShipping(subtotal, shippingThreshold);

  return {
    subtotal,
    tax,
    shipping,
    total: subtotal + tax + shipping,
  };
}

/**
 * Valida si un producto puede ser añadido al carrito
 * Útil para aplicar restricciones de negocio
 */
export function isProductValid(product: {
  id?: string;
  price?: number;
  quantity?: number;
}): boolean {
  return Boolean(
    product.id &&
    product.price !== undefined &&
    product.price > 0 &&
    (!product.quantity || product.quantity > 0)
  );
}

/**
 * Agrupa items del carrito por categoría
 * Útil para mostrar el carrito segmentado
 */
export function groupItemsByCategory(items: CartItem[]): Record<string, CartItem[]> {
  return items.reduce((grouped, item) => {
    const category = item.category || 'Sin categoría';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(item);
    return grouped;
  }, {} as Record<string, CartItem[]>);
}
