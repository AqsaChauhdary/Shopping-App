import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProductListPage from './pages/ProductListPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import useDebounce from './hooks/useDebounce.js'

export default function App() {
  // The search box is in the navbar and the results are on the list page,
  // so the shared state lives here, in their common parent.
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const debouncedSearch = useDebounce(search.trim(), 500)
  const { pathname } = useLocation()

  const resetFilters = () => {
    setSearch('')
    setCategory('')
  }

  return (
    <>
      <Navbar search={search} onSearchChange={setSearch} onHome={resetFilters} />
      {/* A new key on each URL restarts the fade-in animation. */}
      <main className="container page" key={pathname}>
        <Routes>
          <Route
            path="/"
            element={
              <ProductListPage
                search={debouncedSearch}
                category={category}
                onCategoryChange={setCategory}
              />
            }
          />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
