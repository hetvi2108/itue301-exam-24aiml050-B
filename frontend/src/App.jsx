import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar from './components/NavBar';
import LoginPage from './pages/LoginPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import MyAppointmentsPage from './pages/MyAppointmentsPage';

// Lazy load DoctorPanel for performance optimization
const DoctorPanel = lazy(() => import('./pages/DoctorPanel'));

/**
 * Main App component with routing configuration
 * DoctorPanel is lazy loaded to reduce initial bundle size
 */
function AppRoutes() {
  const { user } = useAuth();

  return (
    <>
      {user && <NavBar />}
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route
          path="/book"
          element={
            <ProtectedRoute>
              <BookAppointmentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-appointments"
          element={
            <ProtectedRoute>
              <MyAppointmentsPage />
            </ProtectedRoute>
          }
        />

        {/* Doctor-only Route - Lazy Loaded with Suspense */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute allowedRole="doctor">
              <Suspense fallback={<div className="loading"><div className="spinner"></div>Loading doctor tools...</div>}>
                <DoctorPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
