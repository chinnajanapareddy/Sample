import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const DashboardLayout = ({ children }) => {
  const [dark, setDark] = useState(true);
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setDark((d) => !d);
  };

  const links = {
    student: [{ to: '/student', label: 'Overview' }],
    faculty: [{ to: '/faculty', label: 'Faculty' }],
    admin: [{ to: '/admin', label: 'Admin Analytics' }]
  };

  return (
    <div className="min-h-screen p-4 md:p-6 bg-gradient-to-br from-indigo-900 via-slate-900 to-cyan-800">
      <div className="glass p-4 md:p-6 text-white">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-2xl">EduBot AI</h1>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button
              className="bg-rose-500 px-3 py-1 rounded-lg"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Logout
            </button>
          </div>
        </div>
        <p className="text-sm opacity-80">Welcome {auth?.name} ({auth?.role})</p>
        <div className="flex gap-4 mt-4">
          {(links[auth?.role] || []).map((l) => (
            <Link key={l.to} to={l.to} className="text-cyan-200 hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
};

export default DashboardLayout;
