import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api.js';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (localStorage.getItem('tw_admin_token')) authApi.profile().then(setAdmin).catch(() => localStorage.removeItem('tw_admin_token')).finally(() => setLoading(false)); else setLoading(false); }, []);
  const login = async (payload) => { const data = await authApi.login(payload); localStorage.setItem('tw_admin_token', data.token); setAdmin(data.admin); };
  const updateAdmin = (nextAdmin) => setAdmin(nextAdmin);
  const logout = () => { localStorage.removeItem('tw_admin_token'); setAdmin(null); };
  return <AuthContext.Provider value={{ admin, login, logout, loading, updateAdmin }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
