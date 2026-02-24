import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../services/api';

const COLORS = ['#22d3ee', '#f97316', '#a78bfa', '#34d399', '#fb7185', '#facc15'];

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.get('/admin/analytics').then((res) => setAnalytics(res.data)).catch(() => null);
  }, []);

  if (!analytics) return <div className="glass p-6 text-white">Loading analytics...</div>;

  return (
    <div className="grid md:grid-cols-3 gap-4 text-white">
      <div className="glass p-4">
        <h3>Pass Percentage</h3>
        <p className="text-3xl font-bold">{analytics.passPercentage}%</p>
      </div>
      <div className="glass p-4">
        <h3>Attendance Average</h3>
        <p className="text-3xl font-bold">{analytics.attendanceAverage}%</p>
      </div>
      <div className="glass p-4">
        <h3>Total Students</h3>
        <p className="text-3xl font-bold">{analytics.totalStudents}</p>
      </div>
      <div className="glass p-4 md:col-span-3 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={analytics.failureBySubject} dataKey="failures" nameKey="subject" outerRadius={120}>
              {analytics.failureBySubject.map((entry, i) => <Cell key={entry.subject} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;
