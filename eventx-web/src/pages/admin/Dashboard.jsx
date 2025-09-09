import { useEffect, useMemo, useState } from "react";
import api from "../../lib/api.js";
import React from "react";
import AnalyticsDashboard from "./AnalyticsDashboard";

export default function AdminDashboard() {
   const [events, setEvents] = useState([]);
   useEffect(() => {
      (async () => {
         const { data } = await api.get("/events");
         setEvents(data);
      })();
   }, []);
   const stats = useMemo(() => {
      const totalEvents = events.length;
      const ticketsSold = events.reduce(
         (acc, ev) => acc + ev.seats.filter((s) => s.isBooked).length,
         0
      );
      const revenue = events.reduce(
         (acc, ev) =>
            acc + ev.price * ev.seats.filter((s) => s.isBooked).length,
         0
      );
      return { totalEvents, ticketsSold, revenue };
   }, [events]);
   return (
      <div className="space-y-4">
         <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
         <div className="grid md:grid-cols-3 gap-4">
            <Stat label="Total Events" value={stats.totalEvents} />
            <Stat label="Tickets Sold" value={stats.ticketsSold} />
            <Stat label="Revenue (EGP)" value={stats.revenue} />
         </div>
         <div className="mt-6">
            <h2 className="font-semibold mb-2">Events</h2>
            <table className="w-full text-left border">
               <thead>
                  <tr>
                     <th className="p-2 border">Title</th>
                     <th className="p-2 border">Date</th>
                     <th className="p-2 border">Price</th>
                     <th className="p-2 border">Status</th>
                  </tr>
               </thead>
               <tbody>
                  {events.map((ev) => (
                     <tr key={ev._id}>
                        <td className="p-2 border">{ev.title}</td>
                        <td className="p-2 border">
                           {new Date(ev.date).toLocaleString()}
                        </td>
                        <td className="p-2 border">EGP {ev.price}</td>
                        <td className="p-2 border">{ev.status}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
   );
}

function Stat({ label, value }) {
   return (
      <div className="rounded-2xl p-4 bg-white border">
         <div className="text-sm text-gray-600">{label}</div>
         <div className="text-2xl font-semibold">{value}</div>
         <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <AnalyticsDashboard />
         </div>
      </div>
   );
}
