import { Link, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Users,
  UserCircle,
  Shield,
  Package,
  MapPin,
  FileText,
  CreditCard,
  Archive,
  BarChart3,
  Database,
  FileCheck,
  Settings,
  LogOut
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Users, label: 'Customers', path: '/customers' },
  { icon: UserCircle, label: 'Users', path: '/users' },
  { icon: Shield, label: 'Roles & Permissions', path: '/roles-permissions' },
  { icon: Package, label: 'Bookings', path: '/bookings' },
  { icon: MapPin, label: 'Tracking', path: '/tracking' },
  { icon: FileText, label: 'Billing & Invoices', path: '/billing' },
  { icon: CreditCard, label: 'Payments', path: '/payments' },
  { icon: Archive, label: 'Inventory', path: '/inventory' },
  { icon: BarChart3, label: 'Reports', path: '/reports' },
  { icon: Database, label: 'Master Data', path: '/master-data' },
  { icon: FileCheck, label: 'Contracts', path: '/contracts' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-[#0F172A] text-white flex flex-col">
      <div className="p-6 border-b border-[#1E293B]">
        <h1 className="text-xl font-semibold">SoluNEXA</h1>
        <p className="text-sm text-[#94A3B8] mt-1">Logistics Platform</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#94A3B8] hover:bg-[#1E293B] hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-sm">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-[#1E293B]">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#94A3B8] hover:bg-[#1E293B] hover:text-white transition-colors w-full">
          <LogOut size={20} />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}
