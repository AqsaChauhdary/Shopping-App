import { useEffect, useReducer } from 'react'
import CartContext from './CartContext.js'
import cartReducer from './cartReducer.js'

const STORAGE_KEY = 'mini-shop-cart'

// Reads the saved cart once, when the app starts.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return [] // corrupted data or storage blocked
  }
}

export default function CartProvider({ children }) {
  // The third argument (loadCart) initialises the state lazily.
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage full or blocked: the cart still works until the page is closed.
    }
  }, [items])

  const value = {
    items,
    totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    addItem: (product) => dispatch({ type: 'ADD_ITEM', product }),
    removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', id }),
    updateQuantity: (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', id, quantity }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
