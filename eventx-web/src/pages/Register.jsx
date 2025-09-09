import { useState } from 'react'
import { register } from '../lib/auth.js'
import { useNavigate } from 'react-router-dom'

export default function Register({ onAuthed }){
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: ''});
  const [err, setErr] = useState('');
  const submit = async (e)=>{
    e.preventDefault();
    try{
      await register(form);
      onAuthed?.();
      nav('/events');
    }catch(e){
      setErr(e.response?.data?.message || 'Register failed');
    }
  }
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Register</h1>
      {err && <p className="text-red-600">{err}</p>}
      <form className="space-y-3" onSubmit={submit}>
        <input className="w-full border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className="w-full border p-2 rounded" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        <button className="px-4 py-2 bg-black text-white rounded">Create account</button>
      </form>
    </div>
  )
}
