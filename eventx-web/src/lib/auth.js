import api from './api';

export async function login(email, password){
  const { data } = await api.post('/auth/login', { email, password });
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
}
export async function register(payload){
  const { data } = await api.post('/auth/register', payload);
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
}
export function getProfile(){
  try{ return JSON.parse(localStorage.getItem('user')||'null'); } catch { return null; }
}
export function logout(){
  localStorage.removeItem('token'); localStorage.removeItem('user');
}
