import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="container section">
      <h2>Page not found</h2>
      <Link className="btn ghost" to="/">Go home</Link>
    </div>
  )
}
