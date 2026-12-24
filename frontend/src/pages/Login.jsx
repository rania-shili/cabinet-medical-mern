import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();

  if (user) return <Navigate to="/patients" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await api.post(`/auth/${isRegister ? 'register' : 'login'}`, form);
      dispatch(loginSuccess(res.data));
    } catch (err) {
      setError(err.response?.data?.message || 'Serveur injoignable');
    }
  }

  return (
    <form className="login" onSubmit={submit}>
      <h1>Cabinet médical</h1>
      {isRegister && <input name="name" placeholder="Nom" value={form.name} onChange={change} required />}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="password" type="password" placeholder="Mot de passe" value={form.password} onChange={change} required />
      {error && <p className="error">{error}</p>}
      <button>{isRegister ? 'Créer le compte' : 'Se connecter'}</button>
      <button type="button" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'J’ai déjà un compte' : 'Créer un compte'}
      </button>
    </form>
  );
}
