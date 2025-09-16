import { createContext, useState, useEffect } from 'react';
import api from '../api/client';
export const AuthContext = createContext();
export function AuthProvider({ children }) {
const [user, setUser] = useState(() =>
JSON.parse(localStorage.getItem('user')) || null);
useEffect(() => {
if (user) localStorage.setItem('user', JSON.stringify(user));
else localStorage.removeItem('user');
}, [user]);
const login = async (email, password) => {
const res = await api.post('/auth/login', { email, password });
localStorage.setItem('token', res.data.token);
setUser(res.data.user);

};
const register = async (name, email, password) => {
const res = await api.post('/auth/register', { name, email, password });
localStorage.setItem('token', res.data.token);
setUser(res.data.user);
};
const logout = () => { localStorage.removeItem('token'); setUser(null); };
return <AuthContext.Provider value={{ user, login, logout, register }}
>{children}</AuthContext.Provider>;
}