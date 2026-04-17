import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import AdminDashboard from '../pages/AdminDashboard';
import AdminLoginPage from '../pages/AdminLoginPage';
import HomePage from '../pages/HomePage';
import VoterDashboard from '../pages/VoterDashboard';
import VoterLoginPage from '../pages/VoterLoginPage';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login/admin" element={<AdminLoginPage />} />
        <Route path="/login/votante" element={<VoterLoginPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/votante"
          element={
            <ProtectedRoute allowedRole="votante">
              <VoterDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;