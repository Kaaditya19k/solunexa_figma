import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { LoginPage } from './pages/LoginPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { CustomerManagement } from './pages/CustomerManagement';
import { CreateCustomer } from './pages/CreateCustomer';
import { UserManagement } from './pages/UserManagement';
import { RolesPermissions } from './pages/RolesPermissions';
import { BookingManagement } from './pages/BookingManagement';
import { Tracking } from './pages/Tracking';
import { BillingInvoice } from './pages/BillingInvoice';
import { Payment } from './pages/Payment';
import { Inventory } from './pages/Inventory';
import { Reports } from './pages/Reports';
import { MasterData } from './pages/MasterData';
import { ContractManagement } from './pages/ContractManagement';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="customers" element={<CustomerManagement />} />
          <Route path="customers/create" element={<CreateCustomer />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="roles-permissions" element={<RolesPermissions />} />
          <Route path="bookings" element={<BookingManagement />} />
          <Route path="tracking" element={<Tracking />} />
          <Route path="billing" element={<BillingInvoice />} />
          <Route path="payments" element={<Payment />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="reports" element={<Reports />} />
          <Route path="master-data" element={<MasterData />} />
          <Route path="contracts" element={<ContractManagement />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
