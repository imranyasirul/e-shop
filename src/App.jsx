import { Route, Routes } from 'react-router-dom'
import ErrorPage from './components/common/ErrorPage.jsx'
import RootLayout from './components/layout/RootLayout.jsx'
import HomeIndex from './pages/home/HomeIndex.jsx'
import ShopIndex from './pages/shop/ShopIndex.jsx'
import ProductDetailIndex from './pages/productDetail/ProductDetailIndex.jsx'
import CartIndex from './pages/cart/CartIndex.jsx'
import CheckoutIndex from './pages/checkout/CheckoutIndex.jsx'
import AccountIndex from './pages/account/AccountIndex.jsx'
import RegisterIndex from './pages/registration/RegisterIndex.jsx'
import BlogIndex from './pages/blog/BlogIndex.jsx'
import BlogDetailIndex from './pages/blogDetail/BlogDetailIndex.jsx'
import ContactIndex from './pages/contact/ContactIndex.jsx'
import HomePageV2 from './pages/HomePageV2.jsx'

function App() {
  return (
    <Routes>
      <Route element={<RootLayout/>}>
        <Route index element={<HomeIndex/>} />
        <Route path="home-v2" element={<HomePageV2/>} />
        <Route path="products" element={<ShopIndex/>} />
        <Route path="product/:id" element={<ProductDetailIndex/>} />
        <Route path="cart" element={<CartIndex/>} />
        <Route path="checkout" element={<CheckoutIndex/>} />
        <Route path="register" element={<RegisterIndex/>} />
        <Route path="account" element={<AccountIndex/>} />
        <Route path="blog" element={<BlogIndex/>} />
        <Route path="blog/:id" element={<BlogDetailIndex/>} />
        <Route path="contact" element={<ContactIndex/>} />
        <Route path="*" element={<ErrorPage/>} />
      </Route>
    </Routes>
  )
}

export default App
