export default function Footer(){
  return (
    <footer className="footer">
      <div className="container" style={{display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12}}>
        <div>© {new Date().getFullYear()} FOREVER</div>
        <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
          <span className="badge">Privacy</span>
          <span className="badge">Terms</span>
          <span className="badge">Support</span>
        </div>
      </div>
    </footer>
  )
}
