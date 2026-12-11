# Mini Shop: E-commerce Product Explorer

A React app that browses products from [DummyJSON](https://dummyjson.com/products).

## Features
- Product cards with loading, error (with retry) and empty states
- Search debounced by 500ms (custom `useDebounce` hook) and category filter
- Product detail page at `/product/:id`
- Cart (add, remove, update quantity) using Context API + `useReducer`
- Item count in the navbar; cart saved in `localStorage`

## Tech stack
React 19, React Router 7, Vite 8, plain CSS. Functional components and hooks only.

## Setup
Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Folder structure
```
src/
  components/   Reusable UI (Navbar, ProductCard, CartItem, ...)
  context/      Cart context, provider and reducer
  hooks/        useDebounce, useFetch, useCart
  pages/        ProductList, ProductDetail, Cart, NotFound
  utils/        API URLs and formatting helpers
```

## Screenshots
These were captured with placeholder sample data, not live API data.

| Product list | Search and filter |
| --- | --- |
| ![Product list](screenshots/product-list.png) | ![Search and filter](screenshots/search-filter.png) |

| Product detail | Cart |
| --- | --- |
| ![Product detail](screenshots/product-detail.png) | ![Cart](screenshots/cart.png) |

## Deployment
Import the GitHub repository in Vercel or Netlify. Build command: `npm run build`,
output folder: `dist`. `vercel.json` and `public/_redirects` make a refresh on
`/product/5` work.
