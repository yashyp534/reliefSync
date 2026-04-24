import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NgoDashboard from './pages/NgoDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import TaskManagement from './pages/TaskManagement';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import Communication from './pages/Communication';
import Resources from './pages/Resources';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              {/* Government Only Routes */}
              <Route element={<ProtectedRoute allowedRoles={['government']} />}>
                <Route path="/dashboard" element={<Dashboard />} />
              </Route>

              {/* NGO Only Routes */}
              <Route element={<ProtectedRoute allowedRoles={['ngo']} />}>
                <Route path="/ngo-dashboard" element={<NgoDashboard />} />
              </Route>

              {/* Shared Admin & NGO Routes */}
              <Route element={<ProtectedRoute allowedRoles={['government', 'ngo']} />}>
                <Route path="/resources" element={<Resources />} />
                <Route path="/reports" element={<Reports />} />
              </Route>

              {/* Volunteer Only Routes */}
              <Route element={<ProtectedRoute allowedRoles={['volunteer']} />}>
                <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
