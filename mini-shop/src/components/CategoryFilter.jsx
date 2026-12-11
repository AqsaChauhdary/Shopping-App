import useFetch from '../hooks/useFetch.js'
import { CATEGORIES_URL } from '../utils/api.js'
import { formatCategory } from '../utils/format.js'

export default function CategoryFilter({ value, onChange }) {
  const { data: categories, loading, error, retry } = useFetch(CATEGORIES_URL)

  if (error) {
    return (
      <button type="button" className="button secondary" onClick={retry}>
        Reload categories
      </button>
    )
  }

  return (
    <select
      className="select"
      aria-label="Filter by category"
      value={loading ? '' : value}
      disabled={loading}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">{loading ? 'Loading categories...' : 'All categories'}</option>
      {categories?.map((slug) => (
        <option key={slug} value={slug}>{formatCategory(slug)}</option>
      ))}
    </select>
  )
}
