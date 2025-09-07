import useCart from '../store/cart'

export default function ProductCard({ product }){
  const cart = useCart()
  return (
    <div className="card">
      <img src={product.image} alt={product.title} loading="lazy" />
      <div className="card-body">
        <div className="card-title">{product.title}</div>
        <div style={{ color:'#93a1ad', fontSize:'.92rem' }}>{product.description}</div>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span className="card-price">${product.price}</span>
          <span className="badge">{product.category}</span>
        </div>
        <div className="card-actions">
          <button className="btn" onClick={() => cart.add(product)}>Add to cart</button>
          <button className="btn ghost">Wishlist</button>
        </div>
      </div>
    </div>
  )
}
