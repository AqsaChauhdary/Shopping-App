import { Link, useParams } from 'react-router-dom'
import AddToCartButton from '../components/AddToCartButton.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import useFetch from '../hooks/useFetch.js'
import { getProductUrl } from '../utils/api.js'
import { formatCategory, formatPrice } from '../utils/format.js'

export default function ProductDetailPage() {
  const { id } = useParams() // the ":id" part of /product/:id
  const { data: product, loading, error, retry } = useFetch(getProductUrl(id))

  return (
    <>
      <Link to="/" className="back">← Back to products</Link>

      {loading && <Loader label="Loading product..." />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {product && (
        <article className="detail">
          <img src={product.images?.[0] ?? product.thumbnail} alt={product.title} />
          <div>
            <span className="muted">{formatCategory(product.category)}</span>
            <h1>{product.title}</h1>
            {product.brand && <p className="muted">Brand: {product.brand}</p>}
            <p className="detail-price">{formatPrice(product.price)}</p>
            <p>★ {product.rating} · {product.stock} in stock</p>
            <p>{product.description}</p>
            <AddToCartButton product={product} />
          </div>
        </article>
      )}
    </>
  )
}
