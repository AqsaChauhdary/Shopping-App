import { Link } from 'react-router-dom'
import AddToCartButton from './AddToCartButton.jsx'
import { formatCategory, formatPrice } from '../utils/format.js'

export default function ProductCard({ product, index }) {
  const discount = Math.round(product.discountPercentage ?? 0)
  // The price before the discount, worked out from the percentage.
  const oldPrice = product.price / (1 - (product.discountPercentage ?? 0) / 100)

  return (
    // Each of the first cards appears slightly after the one before it.
    <article className="card" style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}>
      <Link to={`/product/${product.id}`} className="card-link">
        {discount >= 5 && <span className="discount">-{discount}%</span>}
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <div className="card-body">
          <span className="muted">{formatCategory(product.category)}</span>
          <h3>{product.title}</h3>
          <div className="price-row">
            <strong>{formatPrice(product.price)}</strong>
            {discount >= 5 && <s>{formatPrice(oldPrice)}</s>}
          </div>
          <div className="rating">
            <span>★</span> {product.rating}
            {product.reviews && ` (${product.reviews.length} reviews)`}
          </div>
        </div>
      </Link>
      <div className="card-actions">
        <AddToCartButton product={product} />
      </div>
    </article>
  )
}
