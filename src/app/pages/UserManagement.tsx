import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Plus, Edit, Trash2, UserPlus } from 'lucide-react';

const users = [
  { id: 1, name: 'John Doe', email: 'john@acme.com', customer: 'Acme Corp', role: 'Admin', status: 'Active', access: 'Both', expiry: '2027-05-23' },
  { id: 2, name: 'Sarah Smith', email: 'sarah@techstart.com', customer: 'TechStart Ltd', role: 'Ops User', status: 'Active', access: 'Web', expiry: '2026-12-31' },
  { id: 3, name: 'Mike Johnson', email: 'mike@global.com', customer: 'Global Logistics', role: 'Finance User', status: 'Active', access: 'Both', expiry: '2027-03-15' },
  { id: 4, name: 'Emily Davis', email: 'emily@express.com', customer: 'Express Freight', role: 'Normal User', status: 'Inactive', access: 'Mobile', expiry: '2026-08-20' },
  { id: 5, name: 'David Wilson', email: 'david@swift.com', customer: 'Swift Cargo', role: 'CC User', status: 'Active', access: 'Web', expiry: '2027-01-10' },
  { id: 6, name: 'Lisa Anderson', email: 'lisa@prime.com', customer: 'Prime Transport', role: 'Admin', status: 'Active', access: 'Both', expiry: '2027-06-30' },
];

export function UserManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">User Management</h1>
          <p className="text-[#64748B] mt-1">Manage users and their access permissions</p>
        </div>
        <Button variant="primary">
          <UserPlus size={18} className="mr-2" />
          Add User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" size={20} />
              <input
                type="text"
                placeholder="Search users..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Roles</option>
                <option>Admin</option>
                <option>Ops User</option>
                <option>Finance User</option>
                <option>Normal User</option>
                <option>CC User</option>
              </Select>
              <Select>
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Access Type</TableHead>
              <TableHead>Expiry Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.customer}</TableCell>
                  <TableCell>
                    <Badge variant="info">{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <label className="relative inline-block w-10 h-5">
                        <input
                          type="checkbox"
                          defaultChecked={user.status === 'Active'}
                          className="sr-only peer"
                        />
                        <div className="w-10 h-5 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                      </label>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.access === 'Both' ? 'success' : 'default'}>
                      {user.access}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.expiry}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-[#16A34A] hover:bg-green-50 rounded">
                        <Edit size={18} />
                      </button>
                      <button className="p-1.5 text-[#DC2626] hover:bg-red-50 rounded">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
