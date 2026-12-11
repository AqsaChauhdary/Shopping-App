const TILES = [
  { slug: 'womens-dresses', label: 'Fashion', emoji: '👗' },
  { slug: 'laptops', label: 'Laptops', emoji: '💻' },
  { slug: 'smartphones', label: 'Phones', emoji: '📱' },
  { slug: 'furniture', label: 'Furniture', emoji: '🛋️' },
  { slug: 'beauty', label: 'Beauty', emoji: '💄' },
  { slug: 'sports-accessories', label: 'Sports', emoji: '⚽' },
  { slug: 'groceries', label: 'Groceries', emoji: '🛒' },
  { slug: 'mens-watches', label: 'Watches', emoji: '⌚' },
]

export default function CategoryTiles({ value, onChange }) {
  return (
    <div className="tiles">
      {TILES.map((tile) => (
        <button
          key={tile.slug}
          type="button"
          className={value === tile.slug ? 'tile active' : 'tile'}
          aria-pressed={value === tile.slug}
          // Clicking the selected tile again clears the filter.
          onClick={() => onChange(value === tile.slug ? '' : tile.slug)}
        >
          <span aria-hidden="true">{tile.emoji}</span>
          {tile.label}
        </button>
      ))}
    </div>
  )
}
