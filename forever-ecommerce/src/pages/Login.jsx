import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../store/auth'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const auth = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      await auth.login({ email, password })
      navigate('/')
    } catch (err){
      setError(err.message)
    }
  }

  return (
    <div className="container section">
      <h2>Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        {error && <div style={{color:'#ef4444'}}>{error}</div>}
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <button className="btn">Login</button>
        <div style={{color:'#93a1ad'}}>New here? <Link to="/register">Create an account</Link></div>
      </form>
    </div>
  )
}
