/**
 * Tipos e interfaces para el feature de carrito
 * Responsabilidad: Definir la estructura de datos del carrito
 */

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category?: string;
  // No incluimos medidas o estilos aquí; eso es responsabilidad del producto
}

export interface CartState {
  items: CartItem[];
  // Metadata mínima
  createdAt: number;
  updatedAt: number;
}

export interface CartActions {
  // Lectura
  getTotal: () => number;
  getTotalQuantity: () => number;
  getItems: () => CartItem[];

  // Escritura
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  // Persistence (lógica de almacenamiento local)
  loadFromStorage: () => void;
  saveToStorage: () => void;
}

export type CartStore = CartState & CartActions;
