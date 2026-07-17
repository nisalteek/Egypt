import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Suspense, lazy } from 'react';

import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import { ProtectedRoute, AdminRoute } from './components/layout/ProtectedRoute';
import LoadingScreen from './components/ui/LoadingScreen';

// Public pages
const HomePage         = lazy(() => import('./pages/HomePage'));
const ArtifactsPage    = lazy(() => import('./pages/ArtifactsPage'));
const ArtifactDetailPage = lazy(() => import('./pages/ArtifactDetailPage'));
const TimelinePage     = lazy(() => import('./pages/TimelinePage'));
const ExhibitionPage   = lazy(() => import('./pages/ExhibitionPage'));
const AboutPage        = lazy(() => import('./pages/AboutPage'));
const ContactPage      = lazy(() => import('./pages/ContactPage'));
const LoginPage        = lazy(() => import('./pages/LoginPage'));
const RegisterPage     = lazy(() => import('./pages/RegisterPage'));
const ProfilePage      = lazy(() => import('./pages/ProfilePage'));
const NotFoundPage     = lazy(() => import('./pages/NotFoundPage'));

// Admin pages
const AdminDashboard      = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers          = lazy(() => import('./pages/admin/AdminUsers'));
const AdminArtifacts      = lazy(() => import('./pages/admin/AdminArtifacts'));
const AdminAnnouncements  = lazy(() => import('./pages/admin/AdminAnnouncements'));
const AdminFeedback       = lazy(() => import('./pages/admin/AdminFeedback'));
const AdminSettings       = lazy(() => import('./pages/admin/AdminSettings'));

const qc = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 3,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            {/* Public / user routes */}
            <Route element={<MainLayout />}>
              <Route path="/"            element={<HomePage />} />
              <Route path="/artifacts"   element={<ArtifactsPage />} />
              <Route path="/artifacts/:id" element={<ArtifactDetailPage />} />
              <Route path="/timeline"    element={<TimelinePage />} />
              <Route path="/exhibition"  element={<ExhibitionPage />} />
              <Route path="/about"       element={<AboutPage />} />
              <Route path="/contact"     element={<ContactPage />} />
              <Route path="/login"       element={<LoginPage />} />
              <Route path="/register"    element={<RegisterPage />} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="*"            element={<NotFoundPage />} />
            </Route>

            {/* Admin routes */}
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index                    element={<AdminDashboard />} />
              <Route path="users"             element={<AdminUsers />} />
              <Route path="artifacts"         element={<AdminArtifacts />} />
              <Route path="announcements"     element={<AdminAnnouncements />} />
              <Route path="feedback"          element={<AdminFeedback />} />
              <Route path="settings"          element={<AdminSettings />} />
            </Route>
          </Routes>
        </Suspense>

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0D1B3E',
              color: '#E8E0D0',
              border: '1px solid rgba(212,175,55,0.2)',
              borderRadius: '2px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
            },
            success: { iconTheme: { primary: '#D4AF37', secondary: '#0D1B3E' } },
            error:   { iconTheme: { primary: '#f87171', secondary: '#0D1B3E' } },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
