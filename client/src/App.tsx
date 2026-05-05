import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import AthleteDashboard from './pages/AthleteDashboard';
import CheckIn from './pages/CheckIn';
import SessionLibrary from './pages/SessionLibrary';
import SessionDetail from './pages/SessionDetail';
import AthleteProfile from './pages/AthleteProfile';
import CoachDashboard from './pages/CoachDashboard';
import AppShell from './components/layout/AppShell';

function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0F1117' }}>
      <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#3B82F6', borderTopColor: 'transparent' }} />
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'coach' ? '/coach' : '/dashboard'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<RoleRedirect />} />
              <Route path="/dashboard" element={<AthleteDashboard />} />
              <Route path="/checkin" element={<CheckIn />} />
              <Route path="/sessions" element={<SessionLibrary />} />
              <Route path="/sessions/:id" element={<SessionDetail />} />
              <Route path="/profile" element={<AthleteProfile />} />
              <Route path="/coach" element={<CoachDashboard />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
