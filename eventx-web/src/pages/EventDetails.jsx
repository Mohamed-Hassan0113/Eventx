import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../lib/api.js'

export default function EventDetails(){
  const { id } = useParams();
  const [ev, setEv] = useState(null);
  const [seatNo, setSeatNo] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(()=>{ (async()=>{
    const { data } = await api.get(`/events/${id}`);
    setEv(data);
  })() }, [id]);

  async function book(){
    try{
      const { data } = await api.post('/tickets/book', { eventId: ev._id, seatNo, acceptTerms: true });
      setMsg('Booked! Check My Tickets.');
      setEv(await (await api.get(`/events/${id}`)).data);
    }catch(e){
      setMsg(e.response?.data?.message || 'Booking failed');
    }
  }
  if(!ev) return <p>Loading...</p>;
  const available = ev.seats.filter(s=>!s.isBooked);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{ev.title}</h1>
      <p>{ev.description}</p>
      <p>Date: {new Date(ev.date).toLocaleString()}</p>
      <p>Venue: {ev.venue}</p>
      <p>Price: EGP {ev.price}</p>
      <div>
        <label className="block mb-1">Select Seat</label>
        <select className="border p-2 rounded" value={seatNo} onChange={e=>setSeatNo(e.target.value)}>
          <option value="">Choose</option>
          {available.map(s=> <option key={s.seatNo} value={s.seatNo}>{s.seatNo}</option>)}
        </select>
        <button className="ml-2 px-3 py-2 bg-black text-white rounded" onClick={book} disabled={!seatNo}>Book</button>
        {msg && <p className="mt-2">{msg}</p>}
      </div>
    </div>
  )
}
