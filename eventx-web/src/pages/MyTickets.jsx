import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function MyTickets(){
  const [tickets, setTickets] = useState([]);
  useEffect(()=>{ (async()=>{
    const { data } = await api.get('/tickets/mine');
    setTickets(data);
  })() }, []);
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">My Tickets</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {tickets.map(t => (
          <div key={t._id} className="border rounded-xl p-4 bg-white">
            <p className="font-semibold">{t.event?.title}</p>
            <p className="text-sm">{new Date(t.event?.date).toLocaleString()}</p>
            <p className="text-sm">Seat: {t.seatNo}</p>
            {t.qrData && <img src={t.qrData} alt="QR" className="mt-2" />}
          </div>
        ))}
      </div>
    </div>
  )
}
