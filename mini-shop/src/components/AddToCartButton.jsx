import useCart from '../hooks/useCart.js'

export default function AddToCartButton({ product }) {
  const { items, addItem } = useCart()
  const quantity = items.find((item) => item.id === product.id)?.quantity ?? 0

  const soldOut = product.stock < 1
  const atLimit = !soldOut && quantity >= product.stock

  let label = quantity ? `Add to cart (${quantity} in cart)` : 'Add to cart'
  if (soldOut) label = 'Out of stock'
  if (atLimit) label = 'Max stock in cart'

  return (
    <button
      type="button"
      className="button"
      disabled={soldOut || atLimit}
      onClick={() => addItem(product)}
    >
      {label}
    </button>
  )
}
