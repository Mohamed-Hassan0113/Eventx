import { Router } from 'express';
import User from '../models/User.js';
import { signJwt } from '../utils/jwt.js';

const router = Router();

router.post('/register', async (req,res,next)=>{
  try{
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role: role==='admin'?'admin':'user' });
    const token = signJwt({ id: user._id, role: user.role, email: user.email, name: user.name });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role }});
  }catch(e){ next(e); }
});

router.post('/login', async (req,res,next)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if(!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = signJwt({ id: user._id, role: user.role, email: user.email, name: user.name });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role }});
  }catch(e){ next(e); }
});

export default router;
