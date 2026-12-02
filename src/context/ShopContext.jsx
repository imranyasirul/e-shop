import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultInitialCartItems, products } from '../Data/ProductsData.js'
import { formatPrice } from '../utils/formatters.js'

export { products }

const ShopContext = createContext(null)

function normalizeCartItem(item) {
  const title = item.title ?? item.name
  const variant = item.variant ?? item.selectedVariant
  const qty = Number(item.qty ?? item.quantity ?? 1)
  const quantity = Number.isFinite(qty) ? Math.max(1, qty) : 1
  return {
    ...item,
    title,
    name: item.name ?? title,
    variant,
    selectedVariant: item.selectedVariant ?? variant,
    qty: quantity,
    quantity,
  }
}

function loadCart() {
  try {
    const saved = localStorage.getItem('eshop_cart_v2')
    if (saved === null) return defaultInitialCartItems.map(normalizeCartItem)
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) throw new TypeError('Saved cart must be an array')
    if (parsed.length === 0) return parsed
    return parsed.map(normalizeCartItem)
  } catch (error) {
    console.error('Unable to load saved cart', error)
    return defaultInitialCartItems.map(normalizeCartItem)
  }
}

function loadOrders() {
  try {
    const saved = localStorage.getItem('eshop_orders')
    if (saved === null) return []
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) throw new TypeError('Saved orders must be an array')
    return parsed
  } catch (error) {
    console.error('Unable to load saved orders', error)
    return []
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(loadCart)
  const [orders, setOrders] = useState(loadOrders)
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('eshop-wishlist')) || []
    } catch {
      return []
    }
  })
  const [currency, setCurrency] = useState('USD')
  const [language, setLanguage] = useState('English')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => localStorage.setItem('eshop_cart_v2', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('eshop_orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('eshop-wishlist', JSON.stringify(wishlist)), [wishlist])

  const addToCart = (product) => {
    const variant = product.selectedVariant ?? product.variant
    const title = product.title ?? product.name
    const cartProduct = normalizeCartItem({ ...product, title, variant, selectedVariant: variant, qty: 1, quantity: 1 })
    setCart((current) => {
      const found = current.find((item) => item.id === cartProduct.id && (item.selectedVariant ?? item.variant) === variant)
      if (found) return current.map((item) => item.id === cartProduct.id && (item.selectedVariant ?? item.variant) === variant ? { ...item, qty: (item.qty ?? item.quantity ?? 1) + 1, quantity: (item.qty ?? item.quantity ?? 1) + 1 } : item)
      return [...current, cartProduct]
    })
  }

  const clearCart = () => setCart([])
  const addOrder = (order) => setOrders((current) => [order, ...current])
  const registerAccount = (profile) => {
    localStorage.setItem('eshop_account_profile', JSON.stringify(profile))
  }
  const removeFromCart = (id, selectedVariant) => setCart((current) => current.filter((item) => item.id !== id || (selectedVariant !== undefined && (item.selectedVariant ?? item.variant) !== selectedVariant)))
  const updateQuantity = (id, qty, selectedVariant) => setCart((current) => current.map((item) => item.id === id && (selectedVariant === undefined || (item.selectedVariant ?? item.variant) === selectedVariant) ? { ...item, qty: Math.max(1, qty), quantity: Math.max(1, qty) } : item))
  const toggleWishlist = (id) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * (item.qty ?? item.quantity ?? 1), 0), [cart])
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + (item.qty ?? item.quantity ?? 1), 0), [cart])

  const formatCurrency = (amount) => formatPrice(amount, currency)

  return (
    <ShopContext.Provider value={{ cart, addToCart, clearCart, addOrder, orders, registerAccount, removeFromCart, updateQuantity, cartTotal, cartCount, wishlist, toggleWishlist, currency, setCurrency, language, setLanguage, searchQuery, setSearchQuery, products, formatCurrency }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}
