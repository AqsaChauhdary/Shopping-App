import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem.jsx'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/format.js'

export default function CartPage() {
  const { items, totalCount, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="status">
        <h1>Your cart is empty</h1>
        <Link to="/" className="button">Browse products</Link>
      </div>
    )
  }

  return (
    <>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
      <div className="summary">
        <button type="button" className="button secondary" onClick={clearCart}>
          Clear cart
        </button>
        <p>
          Total ({totalCount} {totalCount === 1 ? 'item' : 'items'}):{' '}
          <strong>{formatPrice(totalPrice)}</strong>
        </p>
      </div>
    </>
  )
}
