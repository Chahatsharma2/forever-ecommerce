import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../store/auth'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const auth = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      await auth.register({ name, email, password })
      navigate('/')
    } catch (err){
      setError(err.message)
    }
  }

  return (
    <div className="container section">
      <h2>Create Account</h2>
      <form className="form" onSubmit={handleSubmit}>
        {error && <div style={{color:'#ef4444'}}>{error}</div>}
        <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <button className="btn">Register</button>
        <div style={{color:'#93a1ad'}}>Already have an account? <Link to="/login">Login</Link></div>
      </form>
    </div>
  )
}
