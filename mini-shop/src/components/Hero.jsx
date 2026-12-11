import useFetch from '../hooks/useFetch.js'
import { HERO_URL } from '../utils/api.js'

const SHOWCASE = ['womens-bags', 'mens-shoes', 'fragrances', 'mens-watches']

export default function Hero({ onShopNow }) {
  const { data } = useFetch(HERO_URL)
  // One product picture from each showcase category.
  const pictures = SHOWCASE.map((slug) =>
    data?.products.find((product) => product.category === slug),
  ).filter(Boolean)

  return (
    <section className="hero">
      <div className="hero-text">
        <span className="pill">✦ New season picks</span>
        <h1>Shop Smart,<br /><em>Live Better!</em></h1>
        <p>Discover great deals on your favorite products.</p>
        <button type="button" className="button" onClick={onShopNow}>Shop Now →</button>
      </div>
      <div className="hero-art">
        {pictures.map((product) => (
          <img key={product.id} src={product.thumbnail} alt={product.title} />
        ))}
      </div>
    </section>
  )
}
