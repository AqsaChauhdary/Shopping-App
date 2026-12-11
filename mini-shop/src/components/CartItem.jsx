import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/format.js'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt="" />
      <div className="cart-info">
        <Link to={`/product/${item.id}`}>{item.title}</Link>
        <span className="muted">{formatPrice(item.price)} each</span>
      </div>
      <div className="quantity">
        <button
          type="button"
          aria-label={`Decrease quantity of ${item.title}`}
          disabled={item.quantity <= 1}
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${item.title}`}
          disabled={item.quantity >= item.stock}
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          +
        </button>
      </div>
      <strong className="line-total">{formatPrice(item.price * item.quantity)}</strong>
      <button type="button" className="link-button" onClick={() => removeItem(item.id)}>
        Remove
      </button>
    </li>
  )
}
