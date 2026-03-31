import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SessionProvider } from './context/SessionContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import AuthenticatedLayout from './components/layout/AuthenticatedLayout';
import PublicLayout from './components/layout/PublicLayout';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ScenarioSelectionPage from './pages/ScenarioSelectionPage';
import RoleplayPage from './pages/RoleplayPage';
import AnalysisPage from './pages/AnalysisPage';
import CoachingPage from './pages/CoachingPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';

import AnalyzerPage from './pages/AnalyzerPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SessionProvider>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<LoginPage isSignUp />} />
            </Route>

            {/* Authenticated Routes with standard layout */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AuthenticatedLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/scenarios" element={<ScenarioSelectionPage />} />
                <Route path="/analysis/:sessionId" element={<AnalysisPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>

              {/* Full-screen routes (no side/bottom nav) */}
              <Route path="/roleplay/:sessionId" element={<RoleplayPage />} />
              <Route path="/coaching/:sessionId" element={<CoachingPage />} />
              <Route path="/analyzer/:sessionId" element={<AnalyzerPage />} />
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </SessionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
