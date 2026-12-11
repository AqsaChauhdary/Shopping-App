const BASE_URL = import.meta.env.DEV
  ? 'https://dummyjson.com/products'
  : '/api/products'

// limit=0 asks DummyJSON for every matching product (the default is only 30).
export function getProductsUrl(search, category) {
  if (search) return `${BASE_URL}/search?q=${encodeURIComponent(search)}&limit=0`
  if (category) return `${BASE_URL}/category/${encodeURIComponent(category)}?limit=0`
  return `${BASE_URL}?limit=0`
}

export const CATEGORIES_URL = `${BASE_URL}/category-list`

export const getProductUrl = (id) => `${BASE_URL}/${encodeURIComponent(id)}`

// A light request (only the fields we need) for the banner pictures.
export const HERO_URL = `${BASE_URL}?limit=0&select=title,thumbnail,category`
