// Keeps a quantity between 1 and the available stock.
const clamp = (quantity, stock) => Math.max(1, Math.min(quantity, stock))

// A reducer is a pure function: (current state, action) -> new state.
export default function cartReducer(items, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { id, title, price, thumbnail, stock } = action.product
      if (stock < 1) return items

      const existing = items.find((item) => item.id === id)
      if (existing) {
        return items.map((item) =>
          item.id === id ? { ...item, quantity: clamp(item.quantity + 1, item.stock) } : item,
        )
      }
      return [...items, { id, title, price, thumbnail, stock, quantity: 1 }]
    }

    case 'REMOVE_ITEM':
      return items.filter((item) => item.id !== action.id)

    case 'UPDATE_QUANTITY':
      return items.map((item) =>
        item.id === action.id ? { ...item, quantity: clamp(action.quantity, item.stock) } : item,
      )

    case 'CLEAR_CART':
      return []

    default:
      return items
  }
}
