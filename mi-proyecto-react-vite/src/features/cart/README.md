# 🛒 Carrito de Compras – Arquitectura Profesional

## 📐 Estructura de Carpetas

```
src/features/cart/
├── store/
│   └── cartStore.ts          # Store principal de Zustand
├── types/
│   └── index.ts              # Interfaces y tipos TypeScript
├── hooks/
│   └── useCart.ts            # Hook personalizado para el carrito
├── utils/
│   └── cartCalculations.ts   # Funciones puras de cálculo
├── components/               # (opcional) Componentes del carrito
├── index.ts                  # Exporta pública del feature
└── USAGE_EXAMPLES.md         # Ejemplos prácticos
```

---

## 🎯 Filosofía de Diseño

### Responsabilidades Claras

| Componente | Hace | NO hace |
|---|---|---|
| **cartStore** | Maneja estado, acciones, persistencia | Cálculos complejos, UI |
| **useCart** | Interfaz clara y cercana al dominio | Lógica de estado bruta |
| **cartCalculations** | Funciones puras reutilizables | Efectos secundarios |
| **types** | Define contratos de datos | Implementación |

### Principios

1. **Estado mínimo**: Solo items, createdAt, updatedAt. Los cálculos se derivan.
2. **Acciones claras**: `addItem`, `removeItem`, `updateQuantity`, `clearCart` con semántica de negocio.
3. **Sin lógica de UI**: El carrito no sabe de modales, notificaciones ni rutas.
4. **Escalable**: Checkout, reportes, sincronización con backend usan las mismas funciones.

---

## 🚀 Uso Rápido

### 1️⃣ En un Componente de Producto

```tsx
import { useCart } from '@/features/cart';

function ProductCard({ product }) {
  const { addProduct } = useCart();

  return (
    <button onClick={() => addProduct({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })}>
      Añadir al carrito
    </button>
  );
}
```

### 2️⃣ En la Vista del Carrito

```tsx
import { useCart, calculateFinalTotal } from '@/features/cart';

function CartView() {
  const { items, isEmpty, removeProduct, updateProductQuantity } = useCart();

  if (isEmpty) return <p>Carrito vacío</p>;

  const { subtotal, tax, shipping, total } = calculateFinalTotal(items);

  return (
    <>
      {items.map(item => (
        <CartItemRow key={item.productId} item={item} />
      ))}
      <CartSummary {...{ subtotal, tax, shipping, total }} />
    </>
  );
}
```

### 3️⃣ En el Checkout

```tsx
import { useCart, calculateFinalTotal } from '@/features/cart';

function Checkout() {
  const { items, clear } = useCart();
  const totals = calculateFinalTotal(items);

  const handleCheckout = async () => {
    const response = await api.createOrder({
      items,
      totals, // { subtotal, tax, shipping, total }
    });
    if (response.ok) clear();
  };

  return <CheckoutForm onSubmit={handleCheckout} />;
}
```

---

## 📦 API Pública

### Hook: `useCart()`

Retorna un objeto con:

```typescript
{
  // Estado
  items: CartItem[]
  isEmpty: boolean

  // Cálculos
  total: number
  totalQuantity: number

  // Acciones
  addProduct(product): void
  removeProduct(productId): void
  updateProductQuantity(productId, quantity): void
  clear(): void
}
```

### Store: `useCartStore()`

Para acceso más granular (excepcional):

```typescript
const items = useCartStore(state => state.items);
const total = useCartStore(state => state.getTotal());
const addItem = useCartStore(state => state.addItem);
// ...
```

### Utilidades: `cartCalculations`

```typescript
// Todas son funciones puras, sin estado
calculateSubtotal(items)
calculateTax(subtotal, taxRate?)
calculateTotal(subtotal, taxRate?)
calculateShipping(subtotal, threshold?)
calculateFinalTotal(items, options?) // returns { subtotal, tax, shipping, total }
isProductValid(product)
groupItemsByCategory(items) // Record<category, items[]>
```

---

## 🔌 Integración en main.tsx

Si quieres que el carrito se cargue desde localStorage al iniciar:

```tsx
// main.tsx o App.tsx
import { useCartStore } from '@/features/cart';

function App() {
  useEffect(() => {
    useCartStore.getState().loadFromStorage();
  }, []);

  return <YourApp />;
}
```

*(El middleware `persist` de Zustand maneja gran parte automáticamente)*

---

## 📊 Flujo de Datos

```
Componente (ProductCard)
    ↓ user clicks "Add"
    ↓
useCart().addProduct()
    ↓
useCartStore.addItem()
    ↓
Actualiza estado inmutablemente
    ↓
Suscriptores se re-renderran
    ↓
localStorage se actualiza automáticamente
```

---

## ✨ Características Avanzadas

### Persistencia Automática

El store guarda automáticamente en `localStorage` bajo la clave `cart-store`. Al recargar, se rehidrata.

### Sincronización Backend (Futuro)

Cuando necesites sincronizar con un servidor:

```tsx
// En tu API handler
async function syncCartToServer(items) {
  await api.updateCart({ items });
}

// En useCart hook
const syncCart = useCallback(() => {
  syncCartToServer(items);
}, [items]);
```

### Suscripciones Selectivas

El hook ya optimiza las suscripciones; componentes solo re-renderran si **su dato específico** cambia:

```tsx
const total = useCartStore(state => state.getTotal()); // Solo re-renderiza si total cambia
```

---

## ⚠️ Errores Comunes

❌ **No hagas esto:**
```tsx
const state = useCartStore(); // Suscribe a TODO el estado
```

✅ **Haz esto:**
```tsx
const items = useCartStore(state => state.items); // Suscribe solo a items
```

❌ **No:**
```tsx
// Duplicar cálculos en componentes
const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
```

✅ **Sí:**
```tsx
// Usar utilidades
import { calculateFinalTotal } from '@/features/cart';
const { total } = calculateFinalTotal(items);
```

---

## 🧪 Testing

El store es fácil de testear porque usa funciones puras:

```tsx
import { renderHook, act } from '@testing-library/react';
import { useCart } from '@/features/cart';

test('añadir producto al carrito', () => {
  const { result } = renderHook(() => useCart());

  act(() => {
    result.current.addProduct({
      productId: '1',
      name: 'Sofá',
      price: 500,
      image: 'sofa.jpg',
    });
  });

  expect(result.current.items).toHaveLength(1);
  expect(result.current.total).toBe(500);
});
```

---

## 📝 Resumen

| Aspecto | Solución |
|---|---|
| **Estado** | Zustand con middleware persist |
| **Hooks** | useCart() para interfaz clara |
| **Cálculos** | Funciones puras en cartCalculations |
| **Tipos** | Interfaces completas en types/ |
| **Escalabilidad** | Feature independiente, reutilizable |
| **Persistencia** | localStorage automático |
| **Testing** | Funciones puras, fácil de mockear |

---

## 🎓 Próximos Pasos

1. **Integrar con catálogo**: Feature `catalog` obtiene datos y llama a `useCart().addProduct()`
2. **Crear checkout**: Feature `checkout` usa `calculateFinalTotal()` para mostrar detalles
3. **API de órdenes**: Checkout envía al backend y llama a `clear()`
4. **Sincronización servidor**: Opcional, pero el patrón ya está pensado para ello

---

**¡Tu carrito está listo para escalar!** 🚀
