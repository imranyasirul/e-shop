import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import Topbar from './Topbar.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-white text-dark">
      <ScrollToTop/>
      <Topbar/>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
