const PATHS = {
  bag: 'M6 8h12l1 13H5L6 8zm3 0V6a3 3 0 0 1 6 0v2',
  cart: 'M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01',
  truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19h.01M17 19h.01',
  box: 'M12 3l8 4v10l-8 4-8-4V7l8-4zm-8 4l8 4 8-4m-8 4v10',
  support: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zm13 0h3v5h-3z',
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
