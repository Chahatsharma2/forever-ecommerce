export default function About(){
  return (
    <div className="container section" style={{display:'grid', gap:16}}>
      <h2>About Us</h2>
      <p style={{color:'#93a1ad'}}>
        FOREVER is a design-led eCommerce brand built with simplicity and speed.
        We curate pieces that last beyond seasons—across fashion, accessories, and everyday tech.
      </p>
      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16}}>
        <div className="card"><div className="card-body"><strong>Our Promise</strong><p style={{color:'#93a1ad'}}>Quality products, fair pricing, and human support.</p></div></div>
        <div className="card"><div className="card-body"><strong>Sustainability</strong><p style={{color:'#93a1ad'}}>Thoughtful sourcing and low-impact packaging.</p></div></div>
      </div>
    </div>
  )
}
