import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Event from './models/Event.js';

dotenv.config();
const mongo = process.env.MONGO_URI;

async function run(){
  await mongoose.connect(mongo);
  console.log('Connected for seed.');
  await User.deleteMany({});
  await Event.deleteMany({});

  const admin = await User.create({ name: 'Admin', email: 'admin@eventx.io', password: 'Admin@123', role: 'admin' });
  const user = await User.create({ name: 'User One', email: 'user@eventx.io', password: 'User@123', role: 'user' });

  const events = [];
  for(let i=1;i<=3;i++){
    const seatsTotal = 30;
    const seats = Array.from({ length: seatsTotal }).map((_,n)=>({ seatNo: `S${n+1}`, isBooked: false }));
    events.push({
      title: `Event ${i}`,
      description: `Sample event ${i}`,
      date: new Date(Date.now() + i*86400000),
      venue: `Hall ${i}`,
      price: 100*i,
      seatsTotal,
      seats,
      status: i===1?'active':'upcoming'
    });
  }
  await Event.insertMany(events);
  console.log('Seeded:', { admin: admin.email, user: user.email, events: events.length });
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1); });
