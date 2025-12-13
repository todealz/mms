import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';

// Layout - Mobile first
import MobileLayout from './components/layout/MobileLayout';

// Mobile Pages
import MobileDashboard from './pages/Dashboard/MobileDashboard';
import MobileAssets from './pages/Assets/MobileAssets';
import MobileWorkOrders from './pages/WorkOrders/MobileWorkOrders';
import MobilePreventive from './pages/PreventiveMaintenance/MobilePreventive';
import MobileTechnicians from './pages/Technicians/MobileTechnicians';
import LoginPage from './pages/Login';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Login route - bypassed but kept */}
            <Route path="/login" element={<LoginPage />} />

            {/* Main application routes with mobile layout */}
            <Route path="/" element={<MobileLayout />}>
              {/* Redirect root to dashboard */}
              <Route index element={<Navigate to="/dashboard" replace />} />

              {/* Accueil (Dashboard) */}
              <Route path="dashboard" element={<MobileDashboard />} />

              {/* Équipements (Assets) */}
              <Route path="assets" element={<MobileAssets />} />

              {/* Correctif (Work Orders) */}
              <Route path="work-orders" element={<MobileWorkOrders />} />

              {/* Préventif (Preventive Maintenance) */}
              <Route path="preventive-maintenance" element={<MobilePreventive />} />

              {/* Affectation (Technicians) */}
              <Route path="technicians" element={<MobileTechnicians />} />
            </Route>

            {/* Catch all - redirect to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
