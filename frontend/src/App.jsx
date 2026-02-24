import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/auth/LoginPage';
import StudentDashboard from './pages/student/StudentDashboard';
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

const LayoutWrap = (Component) => (
  <DashboardLayout>
    <Component />
  </DashboardLayout>
);

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/student" element={<ProtectedRoute roles={['student']}>{LayoutWrap(StudentDashboard)}</ProtectedRoute>} />
      <Route path="/faculty" element={<ProtectedRoute roles={['faculty']}>{LayoutWrap(FacultyDashboard)}</ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute roles={['admin']}>{LayoutWrap(AdminDashboard)}</ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
