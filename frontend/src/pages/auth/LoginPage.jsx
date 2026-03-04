import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const navigate = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success('Welcome to EduBot AI');
      navigate(`/${data.role}`);
    } catch {
      toast.error('Invalid login credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-indigo-900 flex items-center justify-center p-4">
      <form onSubmit={submit} className="glass w-full max-w-md p-6 text-white space-y-4">
        <h2 className="text-2xl font-semibold">Login</h2>
        <p className="text-sm opacity-80">Student: roll + password | Faculty/Admin: id + password</p>
        <input className="w-full p-3 rounded-lg bg-slate-800" placeholder="Identifier" onChange={(e) => setForm({ ...form, identifier: e.target.value })} />
        <input type="password" className="w-full p-3 rounded-lg bg-slate-800" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="w-full bg-cyan-500 py-3 rounded-lg">Secure Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
