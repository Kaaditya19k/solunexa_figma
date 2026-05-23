import { Link } from 'react-router';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';

const customers = [
  { id: 1, name: 'Acme Corporation', email: 'contact@acme.com', gst: 'GST12345', status: 'Active', plan: 'Enterprise', users: 25 },
  { id: 2, name: 'TechStart Ltd', email: 'info@techstart.com', gst: 'GST54321', status: 'Active', plan: 'Professional', users: 10 },
  { id: 3, name: 'Global Logistics', email: 'admin@globallog.com', gst: 'GST98765', status: 'Active', plan: 'Enterprise', users: 50 },
  { id: 4, name: 'Express Freight', email: 'support@express.com', gst: 'GST45678', status: 'Inactive', plan: 'Basic', users: 5 },
  { id: 5, name: 'Swift Cargo Services', email: 'hello@swift.com', gst: 'GST78901', status: 'Active', plan: 'Professional', users: 15 },
  { id: 6, name: 'Prime Transport', email: 'contact@prime.com', gst: 'GST23456', status: 'Active', plan: 'Enterprise', users: 30 },
  { id: 7, name: 'Metro Logistics', email: 'info@metro.com', gst: 'GST67890', status: 'Active', plan: 'Basic', users: 8 },
  { id: 8, name: 'Fast Forward Inc', email: 'admin@fastforward.com', gst: 'GST11111', status: 'Pending', plan: 'Professional', users: 12 },
];

export function CustomerManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Customer Management</h1>
          <p className="text-[#64748B] mt-1">Manage all your customers and their accounts</p>
        </div>
        <Link to="/customers/create">
          <Button variant="primary">
            <Plus size={18} className="mr-2" />
            Add Customer
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" size={20} />
              <input
                type="text"
                placeholder="Search customers..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Pending</option>
              </Select>
              <Select>
                <option>All Plans</option>
                <option>Enterprise</option>
                <option>Professional</option>
                <option>Basic</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Customer Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>GST Number</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Users</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{customer.gst}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        customer.status === 'Active'
                          ? 'success'
                          : customer.status === 'Inactive'
                          ? 'danger'
                          : 'warning'
                      }
                    >
                      {customer.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{customer.plan}</TableCell>
                  <TableCell>{customer.users}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-[#2563EB] hover:bg-blue-50 rounded">
                        <Eye size={18} />
                      </button>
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

      <div className="flex items-center justify-between">
        <p className="text-sm text-[#64748B]">Showing 1 to 8 of 8 customers</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  );
}
