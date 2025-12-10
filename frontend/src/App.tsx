
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';

// Layout
import Layout from './components/layout/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import WorkOrdersList from './pages/WorkOrders';
import AssetsList from './pages/Assets';
import TechniciansList from './pages/Technicians';
import PreventiveMaintenancePage from './pages/PreventiveMaintenance';
import ReportsPage from './pages/Reports';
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

            {/* Main application routes with layout */}
            <Route path="/" element={<Layout />}>
              {/* Redirect root to dashboard */}
              <Route index element={<Navigate to="/dashboard" replace />} />

              {/* Dashboard */}
              <Route path="dashboard" element={<Dashboard />} />

              {/* Work Orders */}
              <Route path="work-orders" element={<WorkOrdersList />} />
              <Route path="work-orders/:id" element={<WorkOrdersList />} />

              {/* Assets */}
              <Route path="assets" element={<AssetsList />} />
              <Route path="assets/:id" element={<AssetsList />} />

              {/* Technicians */}
              <Route path="technicians" element={<TechniciansList />} />

              {/* Preventive Maintenance */}
              <Route path="preventive-maintenance" element={<PreventiveMaintenancePage />} />

              {/* Reports */}
              <Route path="reports" element={<ReportsPage />} />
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
