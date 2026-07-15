/**
 * Store del carrito usando Zustand
 * Responsabilidad: Gestionar el estado del carrito y sus acciones
 * NO contiene: lógica de UI, cálculos complejos
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartStore, CartItem } from '../types';

const CART_STORAGE_KEY = 'cart-store';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      // Estado inicial
      items: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),

      // ============ LECTORES ============

      /**
       * Calcula el precio total del carrito
       * Delegamos el cálculo aquí para reutilización
       */
      getTotal: () => {
        const { items } = get();
        return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },

      /**
       * Retorna la cantidad total de items (suma de cantidades)
       */
      getTotalQuantity: () => {
        const { items } = get();
        return items.reduce((sum, item) => sum + item.quantity, 0);
      },

      /**
       * Retorna la lista de items
       */
      getItems: () => {
        return get().items;
      },

      // ============ ESCRITORES ============

      /**
       * Añade un producto al carrito
       * - Si existe, incrementa cantidad
       * - Si no existe, lo crea con cantidad 1
       */
      addItem: (newItem) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === newItem.productId
          );

          let updatedItems: CartItem[];

          if (existingItem) {
            // Incrementar cantidad
            updatedItems = state.items.map((item) =>
              item.productId === newItem.productId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else {
            // Añadir nuevo item con cantidad 1
            updatedItems = [
              ...state.items,
              {
                ...newItem,
                quantity: 1,
              },
            ];
          }

          return {
            items: updatedItems,
            updatedAt: Date.now(),
          };
        });
      },

      /**
       * Elimina un producto del carrito
       */
      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
          updatedAt: Date.now(),
        }));
      },

      /**
       * Actualiza la cantidad de un producto
       * Si la cantidad es 0 o negativa, lo elimina
       */
      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          const updatedItems =
            quantity <= 0
              ? state.items.filter((item) => item.productId !== productId)
              : state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity }
                    : item
                );

          return {
            items: updatedItems,
            updatedAt: Date.now(),
          };
        });
      },

      /**
       * Vacía el carrito completamente
       */
      clearCart: () => {
        set({
          items: [],
          updatedAt: Date.now(),
          createdAt: Date.now(),
        });
      },

      // ============ PERSISTENCE ============

      /**
       * Carga el carrito desde localStorage
       * Se llamará al inicializar la aplicación
       */
      loadFromStorage: () => {
        try {
          const stored = localStorage.getItem(CART_STORAGE_KEY);
          if (stored) {
            const parsed = JSON.parse(stored);
            set({
              items: parsed.items || [],
              createdAt: parsed.createdAt || Date.now(),
              updatedAt: parsed.updatedAt || Date.now(),
            });
          }
        } catch (error) {
          console.error('Error loading cart from storage:', error);
        }
      },

      /**
       * Guarda el carrito en localStorage
       * Se llamará cada vez que cambie el estado
       */
      saveToStorage: () => {
        try {
          const state = get();
          localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify({
              items: state.items,
              createdAt: state.createdAt,
              updatedAt: state.updatedAt,
            })
          );
        } catch (error) {
          console.error('Error saving cart to storage:', error);
        }
      },
    }),
    {
      name: CART_STORAGE_KEY,
      // El middleware persist maneja automáticamente
      // la hidratación y persistencia cuando se renderiza
    }
  )
);
