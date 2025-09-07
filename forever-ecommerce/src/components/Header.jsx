import { NavLink, useNavigate } from 'react-router-dom'
import useCart from '../store/cart'
import useAuth from '../store/auth'
import { useState } from 'react'

export default function Header({ query, setQuery }){
  const cart = useCart()
  const auth = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand" onClick={() => navigate('/')} style={{cursor:'pointer'}}>
          <span className="logo" aria-hidden="true"></span>
          <span>FOREVER</span>
        </div>

        <div className="search" role="search">
          <input
            placeholder="Search products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {auth.user ? (
            <button className="btn ghost" onClick={() => auth.logout()}>Logout</button>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
          <button className="btn" onClick={cart.toggle} aria-label="Open cart">
            Cart • {cart.count()}
          </button>
        </nav>
      </div>
    </header>
  )
}
