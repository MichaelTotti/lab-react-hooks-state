import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [cart, setCart] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')

  const toggleDarkMode = () => setIsDarkMode((current) => !current)

  const addToCart = (product) => {
    setCart((current) => [...current, product])
  }

  return (
    <div
      style={
        isDarkMode
          ? { minHeight: '100vh', backgroundColor: '#242424', color: 'white', padding: '20px' }
          : { minHeight: '100vh', backgroundColor: 'white', color: '#213547', padding: '20px' }
      }
    >
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      <DarkModeToggle isDarkMode={isDarkMode} onToggle={toggleDarkMode} />

      <label>Filter by Category: </label>
      <select
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
      >
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList
        selectedCategory={selectedCategory}
        onAddToCart={addToCart}
      />

      <Cart cartItems={cart} />
    </div>
  )
}

export default App
