import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar.jsx'
import Icon from './Icon.jsx'
import useCart from '../hooks/useCart.js'

export default function Navbar({ search, onSearchChange, onHome }) {
  const { totalCount } = useCart()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // Typing on another page takes the user to the results.
  const handleSearch = (value) => {
    onSearchChange(value)
    if (pathname !== '/') navigate('/')
  }

  return (
    <header className="navbar">
      <nav className="container navbar-inner">
        <Link to="/" className="brand" onClick={onHome}>
          <Icon name="bag" />
          <span>Shop<b>Ease</b></span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" onClick={onHome}>Home</NavLink>
        </div>
        <SearchBar value={search} onChange={handleSearch} />
        <NavLink to="/cart" className="cart-link" aria-label="Cart">
          <Icon name="cart" />
          {/* The key changes with the count, which replays the "pop" animation. */}
          <span key={totalCount} className="badge" data-testid="cart-count">{totalCount}</span>
        </NavLink>
      </nav>
    </header>
  )
}
