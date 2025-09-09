import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import { Link } from 'react-router-dom'

export default function Events(){
  const [events, setEvents] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  useEffect(()=>{ fetch(); }, []);
  async function fetch(){
    const { data } = await api.get('/events');
    setEvents(data);
  }
  const filtered = events.filter(e => (!status || e.status===status) && (!q || e.title.toLowerCase().includes(q.toLowerCase())));
  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input className="border p-2 rounded" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="border p-2 rounded" value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="upcoming">Upcoming</option>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
        </select>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {filtered.map(ev => (
          <Link key={ev._id} to={`/events/${ev._id}`} className="border rounded-xl p-4 bg-white">
            <h3 className="font-semibold">{ev.title}</h3>
            <p className="text-sm">{new Date(ev.date).toLocaleString()}</p>
            <p className="text-sm">{ev.venue}</p>
            <p className="text-sm">EGP {ev.price}</p>
            <p className="text-xs mt-1">Status: {ev.status}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
