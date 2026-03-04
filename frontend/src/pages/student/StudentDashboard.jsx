import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../services/api';

const StudentDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/students/me').then((res) => setData(res.data)).catch(() => null);
  }, []);

  if (!data) return <div className="glass p-6 text-white animate-pulse">Loading dashboard skeleton...</div>;

  const marks = Object.entries(data.subjects || {}).map(([subject, marks]) => ({ subject, marks }));

  return (
    <div className="grid lg:grid-cols-3 gap-4 text-white">
      <div className="glass p-4 lg:col-span-2">
        <h3 className="font-semibold mb-3">Marks Overview</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={marks}>
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="marks" fill="#22d3ee" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="glass p-4 space-y-2">
        <p>Attendance: <span className={data.attendance < 75 ? 'text-red-400' : 'text-green-300'}>{data.attendance}%</span></p>
        <p>Category: {data.performanceCategory}</p>
        <p>Weak Subjects: {data.weakSubjects.join(', ') || 'None'}</p>
        <h4 className="mt-3 font-semibold">AI Strategy</h4>
        <p className="text-sm opacity-90">{data.ai.strategy}</p>
      </div>
      <div className="glass p-4 lg:col-span-3">
        <h3 className="font-semibold mb-2">AI Improvement Roadmap</h3>
        <ul className="list-disc pl-6 space-y-1">
          {data.ai.roadmap.map((step) => <li key={step}>{step}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default StudentDashboard;
