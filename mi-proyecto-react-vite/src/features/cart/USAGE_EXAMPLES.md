/**
 * GUÍA DE USO DEL CARRITO - EJEMPLOS PRÁCTICOS
 * 
 * Cómo usar el store y el hook del carrito en tus componentes
 */

// ============ EJEMPLO 1: Componente que añade productos ============

import { useCart } from '@/features/cart';

function ProductCard({ product }) {
  const { addProduct } = useCart();

  const handleAddToCart = () => {
    addProduct({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      // NO pasamos quantity, se añade automáticamente con 1
    });
  };

  return (
    <div>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={handleAddToCart}>Añadir al carrito</button>
    </div>
  );
}

// ============ EJEMPLO 2: Mostrar el carrito ============

import { useCart, calculateFinalTotal } from '@/features/cart';

function CartView() {
  const { items, isEmpty, total, removeProduct, updateProductQuantity } = useCart();

  if (isEmpty) {
    return <p>El carrito está vacío</p>;
  }

  // Calcular detalles con opciones personalizadas
  const { subtotal, tax, shipping, total: finalTotal } = calculateFinalTotal(items, {
    taxRate: 0.19, // 19% de impuesto
    shippingThreshold: 50, // Envío gratis si > 50
  });

  return (
    <div>
      <h2>Mi Carrito ({items.length} items)</h2>

      {items.map((item) => (
        <div key={item.productId}>
          <img src={item.image} alt={item.name} />
          <h4>{item.name}</h4>
          <p>${item.price}</p>

          <input
            type="number"
            value={item.quantity}
            onChange={(e) =>
              updateProductQuantity(item.productId, parseInt(e.target.value))
            }
            min="1"
          />

          <button onClick={() => removeProduct(item.productId)}>Quitar</button>
        </div>
      ))}

      <div>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Impuesto: ${tax.toFixed(2)}</p>
        <p>Envío: ${shipping.toFixed(2)}</p>
        <h3>Total: ${finalTotal.toFixed(2)}</h3>
      </div>

      <button>Proceder al checkout</button>
    </div>
  );
}

// ============ EJEMPLO 3: Mini carrito en el header ============

import { useCart } from '@/features/cart';

function MiniCart() {
  const { isEmpty, totalQuantity, total, items } = useCart();

  if (isEmpty) {
    return <div>🛒 (0)</div>;
  }

  return (
    <div className="mini-cart">
      <span>🛒 {totalQuantity}</span>
      <div className="dropdown">
        {items.map((item) => (
          <div key={item.productId}>
            {item.name} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
          </div>
        ))}
        <p>Total: ${total.toFixed(2)}</p>
        <button>Ver carrito completo</button>
      </div>
    </div>
  );
}

// ============ EJEMPLO 4: Acceder al store directamente (menos recomendado) ============

import { useCartStore } from '@/features/cart';

function DirectStoreAccess() {
  // Solo si necesitas algo muy específico
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());

  // Para la mayoría de casos, usa useCart() en lugar de esto
  return <div>Total: ${total.toFixed(2)}</div>;
}

// ============ EJEMPLO 5: Checkout (reutiliza cálculos) ============

import { useCart, calculateFinalTotal } from '@/features/cart';

function CheckoutForm() {
  const { items, clear } = useCart();

  const totals = calculateFinalTotal(items);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Enviar al backend con los datos calculados
    const response = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        items,
        subtotal: totals.subtotal,
        tax: totals.tax,
        shipping: totals.shipping,
        total: totals.total,
        // ... otros datos del checkout
      }),
    });

    if (response.ok) {
      clear(); // Vaciar el carrito después de comprar
      // Redirigir a confirmación
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Formulario del checkout */}
      <button type="submit">Confirmar compra</button>
    </form>
  );
}

// ============ BUENAS PRÁCTICAS ============

/*
✅ DO:
- Usa useCart() en componentes para interfaz clara
- Mantén la lógica de cálculos en cartCalculations.ts
- Suscríbete solo a lo que necesitas desde el hook
- Usa calculateFinalTotal() en checkout para coherencia

❌ DON'T:
- No manipules directamente el estado de Zustand sin razón
- No mezcles lógica de carrito con lógica de UI
- No duplicues cálculos en múltiples componentes
- No stores el carrito en otros lugares (usa Zustand como fuente única)

🔄 FLUJO TÍPICO:
1. Usuario hace clic en "Añadir al carrito" 
   → ProductCard llama a addProduct()
   → useCartStore actualiza items
   → Las suscripciones se re-renderran automáticamente

2. Usuario modifica cantidad
   → CartView llama a updateProductQuantity()
   → El cálculo del total se actualiza automáticamente

3. Usuario va al checkout
   → CheckoutForm usa calculateFinalTotal() con items actuales
   → Envía al backend y llama a clear()
*/
