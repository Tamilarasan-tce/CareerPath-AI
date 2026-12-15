import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('careerpath_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(r=>setUser(r.data)).catch(()=>localStorage.removeItem('careerpath_token')).finally(()=>setLoading(false));
  }, []);
  const login = async (credentials) => { const r=await api.post('/auth/login',credentials); localStorage.setItem('careerpath_token',r.data.token); setUser(r.data.user); return r.data.user; };
  const register = async (data) => { const r=await api.post('/auth/register',data); localStorage.setItem('careerpath_token',r.data.token); setUser(r.data.user); return r.data.user; };
  const logout = () => { localStorage.removeItem('careerpath_token'); setUser(null); };
  return <AuthContext.Provider value={{user,loading,login,register,logout,setUser}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
