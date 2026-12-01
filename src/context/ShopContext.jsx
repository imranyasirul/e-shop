import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ShopContext = createContext(null)

export const products = [
  { id: 1, name: 'JPhone 13 High Quality Value Buy', category: 'Phone', price: 999, reviews: 50, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: false, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'WH-1000XM4 Wireless Headphones', category: 'Audio', price: 59, oldPrice: 118, reviews: 120, rating: 5, isBestSeller: true, isNewArrival: false, isLimitedSale: true, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'S21 Laptop Ultra HD LED Screen', category: 'Laptop', price: 1199, reviews: 100, rating: 5, isBestSeller: false, isNewArrival: true, isLimitedSale: false, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Mini Polaroid Camera with Flash', category: 'Camera', price: 79, reviews: 70, rating: 4, isBestSeller: true, isNewArrival: false, isLimitedSale: true, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'AG OLED65CXPUA 4K Smart OLED TV', category: 'Television', price: 2799, reviews: 20, rating: 5, isBestSeller: false, isNewArrival: true, isLimitedSale: false, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Studio Pro Wireless Earbuds', category: 'Audio', price: 149, reviews: 84, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: true, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80' },
  { id: 7, name: 'NovaBook 15 Performance Laptop', category: 'Laptop', price: 899, reviews: 64, rating: 4, isBestSeller: false, isNewArrival: true, isLimitedSale: true, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80' },
  { id: 8, name: 'PixelZoom Mirrorless Camera', category: 'Camera', price: 649, reviews: 42, rating: 5, isBestSeller: true, isNewArrival: false, isLimitedSale: false, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=600&q=80' },
  { id: 9, name: 'Pocket Smartphone 128GB', category: 'Phone', price: 449, reviews: 96, rating: 4, isBestSeller: true, isNewArrival: true, isLimitedSale: true, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80' },
  { id: 10, name: 'CrystalView 55 Inch Television', category: 'Television', price: 799, reviews: 38, rating: 5, isBestSeller: false, isNewArrival: false, isLimitedSale: true, image: 'https://images.unsplash.com/photo-1577979749830-f1d742b96791?auto=format&fit=crop&w=600&q=80' },
  { id: 11, name: 'Orange Watch 12 High Quality Health Sensor', category: 'Watch', price: 959.99, oldPrice: 1919.99, reviews: 120, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: true, image: '' },
  { id: 12, name: 'Ultra Tablet Qwerty HD 10765 Series', category: 'Tablet', price: 799, reviews: 100, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: false, image: '' },
  { id: 13, name: 'QuietComfort 45 Wireless Headphone', category: 'Audio', price: 329.99, reviews: 120, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: false, image: '' },
  { id: 14, name: 'Surface Laptop 4 XPS 13 Plus 64GB i7', category: 'Laptop', price: 2399.99, oldPrice: 2878, reviews: 120, rating: 5, isBestSeller: false, isNewArrival: true, isLimitedSale: true, image: '' },
  { id: 15, name: 'CamPro HERO10 Black Sleek Design 2023', category: 'Camera', price: 1499.99, reviews: 20, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: false, image: '' },
  { id: 16, name: 'Smart Fitness Watch Series 8', category: 'Watch', price: 389.99, reviews: 86, rating: 5, isBestSeller: false, isNewArrival: true, isLimitedSale: true, image: '' },
  { id: 17, name: 'UltraPad Pro 12.9 Tablet', category: 'Tablet', price: 649, reviews: 74, rating: 5, isBestSeller: true, isNewArrival: false, isLimitedSale: false, image: '' },
  { id: 18, name: 'Studio ANC Wireless Speaker', category: 'Audio', price: 219.99, reviews: 58, rating: 4, isBestSeller: false, isNewArrival: true, isLimitedSale: true, image: '' },
  { id: 19, name: 'AirBook 14 Lightweight Laptop', category: 'Laptop', price: 1099, reviews: 92, rating: 5, isBestSeller: true, isNewArrival: true, isLimitedSale: false, image: '' },
  { id: 20, name: 'Mirror Pro 8K Digital Camera', category: 'Camera', price: 899.99, reviews: 44, rating: 5, isBestSeller: false, isNewArrival: true, isLimitedSale: true, image: '' },
]

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('eshop-cart')
      if (saved) return JSON.parse(saved)
    } catch {
      return [{ id: 'default-item', name: 'JPhone 13 Demo Product', category: 'Phone', price: 150, quantity: 1 }]
    }
    return [{ id: 'default-item', name: 'JPhone 13 Demo Product', category: 'Phone', price: 150, quantity: 1, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80' }]
  })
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

  useEffect(() => localStorage.setItem('eshop-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('eshop-wishlist', JSON.stringify(wishlist)), [wishlist])

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      if (found) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id))
  const updateQuantity = (id, qty) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, qty) } : item))
  const toggleWishlist = (id) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])

  const formatCurrency = (amount) => {
    if (currency === 'EUR') return `EUR ${(amount * 0.92).toFixed(2).replace('.', ',')}`
    if (currency === 'BDT') return `BDT ${(amount * 110).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
    return `$ ${amount.toFixed(2).replace('.', ',')}`
  }

  return (
    <ShopContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartTotal, cartCount, wishlist, toggleWishlist, currency, setCurrency, language, setLanguage, searchQuery, setSearchQuery, products, formatCurrency }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}
