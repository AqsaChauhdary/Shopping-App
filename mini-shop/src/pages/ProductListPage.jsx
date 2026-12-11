import Hero from '../components/Hero.jsx'
import CategoryTiles from '../components/CategoryTiles.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Perks from '../components/Perks.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import useFetch from '../hooks/useFetch.js'
import { getProductsUrl } from '../utils/api.js'
import { formatCategory } from '../utils/format.js'

const scrollToProducts = () =>
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })

// `search` arrives already debounced (see App.jsx).
export default function ProductListPage({ search, category, onCategoryChange }) {
  const { data, loading, error, retry } = useFetch(getProductsUrl(search, category))

  // The API cannot search and filter by category in one request,
  // so while searching we apply the category filter here.
  // Highest rated products are shown first.
  const products = (data?.products ?? [])
    .filter((product) => !category || product.category === category)
    .sort((a, b) => b.rating - a.rating)

  let heading = 'Trending Products'
  if (category) heading = formatCategory(category)
  if (search) heading = `Results for "${search}"`

  return (
    <>
      {!search && <Hero onShopNow={scrollToProducts} />}
      <CategoryTiles value={category} onChange={onCategoryChange} />

      <div className="section-head" id="products">
        <h2>{heading}</h2>
        <CategoryFilter value={category} onChange={onCategoryChange} />
      </div>

      <div className="shop-layout">
        <section>
          {loading && <Loader label="Loading products..." />}
          {error && <ErrorMessage message={error} onRetry={retry} />}

          {!loading && !error && (
            products.length === 0 ? (
              <p className="status">No products match your search.</p>
            ) : (
              <>
                <p className="muted">
                  {products.length} {products.length === 1 ? 'product' : 'products'}
                </p>
                <div className="grid">
                  {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </>
            )
          )}
        </section>
        <Perks />
      </div>
    </>
  )
}
