export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search products..."
      aria-label="Search products"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
