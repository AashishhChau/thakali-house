import { createContext, useContext, useMemo, useReducer, useState } from "react";

const CartContext = createContext(null);

const DELIVERY_FEE = 100;

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.id === action.item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, quantity: i.quantity + (action.quantity || 1) } : i
          ),
        };
      }
      return {
        items: [...state.items, { ...action.item, quantity: action.quantity || 1 }],
      };
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.id !== action.id) };
    case "INCREASE_QTY":
      return {
        items: state.items.map((i) => (i.id === action.id ? { ...i, quantity: i.quantity + 1 } : i)),
      };
    case "DECREASE_QTY":
      return {
        items: state.items
          .map((i) => (i.id === action.id ? { ...i, quantity: i.quantity - 1 } : i))
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const value = useMemo(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const delivery = state.items.length > 0 ? DELIVERY_FEE : 0;
    const total = subtotal + delivery;

    return {
      items: state.items,
      subtotal,
      delivery,
      total,
      totalQuantity,
      addItem: (item, quantity = 1) => dispatch({ type: "ADD_ITEM", item, quantity }),
      removeItem: (id) => dispatch({ type: "REMOVE_ITEM", id }),
      increaseQty: (id) => dispatch({ type: "INCREASE_QTY", id }),
      decreaseQty: (id) => dispatch({ type: "DECREASE_QTY", id }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
      isDrawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
    };
  }, [state, isDrawerOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
