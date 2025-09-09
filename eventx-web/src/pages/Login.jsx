import { useState } from 'react'
import { login } from '../lib/auth.js'
import { useNavigate } from 'react-router-dom'

export default function Login({ onAuthed }){
  const nav = useNavigate();
  const [email, setEmail] = useState('admin@eventx.io');
  const [password, setPassword] = useState('Admin@123');
  const [err, setErr] = useState('');

  const submit = async (e)=>{
    e.preventDefault();
    try{
      await login(email, password);
      onAuthed?.();
      nav('/events');
    }catch(e){
      setErr(e.response?.data?.message || 'Login failed');
    }
  }
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      {err && <p className="text-red-600">{err}</p>}
      <form className="space-y-3" onSubmit={submit}>
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="px-4 py-2 bg-black text-white rounded">Login</button>
      </form>
    </div>
  )
}
