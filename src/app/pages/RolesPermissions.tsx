import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Plus, Edit } from 'lucide-react';

const modules = [
  'Dashboard',
  'Customers',
  'Users',
  'Bookings',
  'Tracking',
  'Billing',
  'Payments',
  'Inventory',
  'Reports',
  'Master Data',
  'Contracts',
  'Settings',
];

const roles = [
  { name: 'Admin', count: 12, color: 'success' },
  { name: 'Ops User', count: 35, color: 'info' },
  { name: 'Finance User', count: 18, color: 'warning' },
  { name: 'Normal User', count: 67, color: 'default' },
  { name: 'CC User', count: 24, color: 'info' },
];

const permissions = {
  Admin: { create: true, edit: true, delete: true, view: true },
  'Ops User': { create: true, edit: true, delete: false, view: true },
  'Finance User': { create: false, edit: true, delete: false, view: true },
  'Normal User': { create: false, edit: false, delete: false, view: true },
  'CC User': { create: false, edit: true, delete: false, view: true },
};

export function RolesPermissions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Roles & Permissions</h1>
          <p className="text-[#64748B] mt-1">Manage user roles and their permissions</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Create Role
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {roles.map((role) => (
          <Card key={role.name}>
            <CardContent className="py-6">
              <div className="flex items-center justify-between mb-2">
                <Badge variant={role.color as any}>{role.name}</Badge>
                <button className="text-[#64748B] hover:text-[#2563EB]">
                  <Edit size={16} />
                </button>
              </div>
              <p className="text-2xl font-semibold text-[#111827] mt-3">{role.count}</p>
              <p className="text-sm text-[#64748B] mt-1">Users</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-[#111827]">Permission Matrix</h3>
          <p className="text-sm text-[#64748B] mt-1">Manage module-level permissions for each role</p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-[#64748B] uppercase tracking-wider sticky left-0 bg-[#F8FAFC]">
                    Module
                  </th>
                  {Object.keys(permissions).map((role) => (
                    <th key={role} className="px-6 py-3 text-center" colSpan={4}>
                      <Badge variant="info" className="mb-2">{role}</Badge>
                      <div className="grid grid-cols-4 gap-2 text-xs font-medium text-[#64748B] uppercase mt-2">
                        <span>Create</span>
                        <span>Edit</span>
                        <span>Delete</span>
                        <span>View</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#E2E8F0]">
                {modules.map((module) => (
                  <tr key={module} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 text-sm font-medium text-[#111827] sticky left-0 bg-white">
                      {module}
                    </td>
                    {Object.entries(permissions).map(([role, perms]) => (
                      <td key={role} className="px-6 py-4" colSpan={4}>
                        <div className="grid grid-cols-4 gap-2">
                          <div className="flex justify-center">
                            <input
                              type="checkbox"
                              defaultChecked={perms.create}
                              className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                            />
                          </div>
                          <div className="flex justify-center">
                            <input
                              type="checkbox"
                              defaultChecked={perms.edit}
                              className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                            />
                          </div>
                          <div className="flex justify-center">
                            <input
                              type="checkbox"
                              defaultChecked={perms.delete}
                              className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                            />
                          </div>
                          <div className="flex justify-center">
                            <input
                              type="checkbox"
                              defaultChecked={perms.view}
                              className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                            />
                          </div>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="primary">Save Permissions</Button>
      </div>
    </div>
  );
}
