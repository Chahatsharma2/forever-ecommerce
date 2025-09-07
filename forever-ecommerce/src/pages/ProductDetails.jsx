import { useParams, Link, useNavigate } from 'react-router-dom'
import data from '../data/products.json'
import useCart from '../store/cart'

export default function ProductDetails(){
  const { id } = useParams()
  const navigate = useNavigate()
  const product = data.find(p => String(p.id) === id)
  const cart = useCart()

  if (!product) return (
    <div className="container section">
      <p>Product not found.</p>
      <button className="btn ghost" onClick={() => navigate(-1)}>Go back</button>
    </div>
  )

  return (
    <div className="container section">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
        <img src={product.image} alt={product.title} style={{width:'100%', borderRadius:18, border:'1px solid rgba(255,255,255,.06)'}}/>
        <div>
          <span className="badge">{product.category}</span>
          <h2 style={{margin:'8px 0'}}>{product.title}</h2>
          <p style={{color:'#93a1ad'}}>{product.description}</p>
          <h3>${product.price}</h3>
          <div style={{display:'flex', gap:10, marginTop:10}}>
            <button className="btn" onClick={() => cart.add(product)}>Add to cart</button>
            <Link className="btn ghost" to="/shop">Continue shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
