import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

export default function App(){
  const location = useLocation()
  const [query, setQuery] = useState('')

  useEffect(() => {
    // scroll to top on route change
    window.scrollTo(0,0)
  }, [location.pathname])

  return (
    <>
      <Header query={query} setQuery={setQuery} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop query={query} />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CartDrawer />
    </>
  )
}
