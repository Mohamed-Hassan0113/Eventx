import { Link, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Events from './pages/Events.jsx'
import EventDetails from './pages/EventDetails.jsx'
import AdminDashboard from './pages/admin/Dashboard.jsx'
import MyTickets from './pages/MyTickets.jsx'
import { useEffect, useState } from 'react'
import { getProfile, logout } from './lib/auth.js'

export default function App(){
  const [user, setUser] = useState(getProfile());
  useEffect(()=>{
    const onStorage = ()=> setUser(getProfile());
    window.addEventListener('storage', onStorage);
    return ()=> window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <div className="min-h-screen text-gray-900">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold">EventX Studio</Link>
          <nav className="space-x-4">
            <Link to="/events">Events</Link>
            {user && <Link to="/tickets">My Tickets</Link>}
            {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
            {!user ? <Link to="/login">Login</Link> : <button onClick={()=>{ logout(); setUser(null); }} className="px-3 py-1 rounded bg-gray-100">Logout</button>}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/events" />} />
          <Route path="/login" element={<Login onAuthed={()=>setUser(getProfile())} />} />
          <Route path="/register" element={<Register onAuthed={()=>setUser(getProfile())} />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/tickets" element={<RequireAuth><MyTickets /></RequireAuth>} />
          <Route path="/admin" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
        </Routes>
      </main>
    </div>
  )
}

function RequireAuth({ children }){
  const user = getProfile();
  if(!user) return <Navigate to="/login" replace />;
  return children;
}
function RequireAdmin({ children }){
  const user = getProfile();
  if(!user || user.role!=='admin') return <Navigate to="/login" replace />;
  return children;
}
