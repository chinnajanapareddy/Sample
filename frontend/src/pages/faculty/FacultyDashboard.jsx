import { useEffect, useState } from 'react';
import api from '../../services/api';

const FacultyDashboard = () => {
  const [students, setStudents] = useState([]);
  const [rollNumber, setRollNumber] = useState('');

  const load = async () => {
    const { data } = await api.get('/faculty/students', { params: { rollNumber } });
    setStudents(data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="glass p-4 text-white">
      <h3 className="font-semibold text-xl">Faculty Control Center</h3>
      <div className="flex gap-2 my-3">
        <input className="p-2 rounded bg-slate-800" placeholder="Search by roll number" onChange={(e) => setRollNumber(e.target.value)} />
        <button className="bg-cyan-500 px-3 rounded" onClick={load}>Search</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr><th>Roll</th><th>Name</th><th>Attendance</th><th>Category</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t border-white/10">
                <td>{s.rollNumber}</td><td>{s.name}</td><td>{s.attendance}%</td><td>{s.performanceCategory}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FacultyDashboard;
