export const formatPrice = (value) => `$${value.toFixed(2)}`

// "home-decoration" -> "Home Decoration"
export const formatCategory = (slug) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
