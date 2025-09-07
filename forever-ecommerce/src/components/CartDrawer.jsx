import useCart from '../store/cart'

export default function CartDrawer(){
  const cart = useCart()
  return (
    <aside className={cart.isOpen ? 'drawer open' : 'drawer'} aria-hidden={!cart.isOpen} aria-label="Shopping cart">
      <div className="drawer-header">
        <strong>Cart</strong>
        <button className="btn ghost" onClick={cart.close}>Close</button>
      </div>
      <div className="drawer-body">
        {cart.items.length === 0 && <div>Your cart is empty.</div>}
        {cart.items.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div>
              <div style={{fontWeight:700}}>{item.title}</div>
              <div style={{color:'#93a1ad', fontSize:'.9rem'}}>${item.price}</div>
            </div>
            <div className="qty">
              <button onClick={() => cart.dec(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => cart.inc(item.id)}>+</button>
            </div>
            <button onClick={() => cart.remove(item.id)} aria-label="Remove">✕</button>
          </div>
        ))}
      </div>
      <div className="drawer-footer" style={{display:'grid', gap:10}}>
        <div style={{display:'flex', justifyContent:'space-between'}}>
          <span>Total</span>
          <strong>${cart.total()}</strong>
        </div>
        <button className="btn">Checkout</button>
      </div>
    </aside>
  )
}
