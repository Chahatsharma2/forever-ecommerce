import { Link } from 'react-router-dom'
import data from '../data/products.json'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const featured = data.slice(0, 8)
  return (
    <div className="container">
      <section className="hero">
        <div className="panel">
          <span className="badge">New Season</span>
          <h1>Discover styles that last. <br/>Welcome to <em>FOREVER</em>.</h1>
          <p>Handpicked selections across fashion, accessories, and tech—crafted for everyday elegance.</p>
          <div style={{display:'flex', gap:10, marginTop:10}}>
            <Link to="/shop" className="btn">Shop now</Link>
            <Link to="/about" className="btn ghost">Learn more</Link>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1543087903-b79ea4d62d8f?q=80&w=1600&auto=format&fit=crop" alt="Hero" />
      </section>

      <section className="section">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <h2>Featured</h2>
          <Link to="/shop" className="badge">View all</Link>
        </div>
        <div className="grid products">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
