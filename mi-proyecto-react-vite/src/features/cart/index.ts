/**
 * Exporta públicamente todo el feature cart
 * Otros features solo deben importar desde aquí
 */

// Store
export { useCartStore } from './store/cartStore';

// Hooks
export { useCart } from './hooks/useCart';

// Types
export type { CartItem, CartState, CartActions, CartStore } from './types';

// Utils
export {
  calculateSubtotal,
  calculateTax,
  calculateTotal,
  calculateShipping,
  calculateFinalTotal,
  isProductValid,
  groupItemsByCategory,
} from './utils/cartCalculations';
