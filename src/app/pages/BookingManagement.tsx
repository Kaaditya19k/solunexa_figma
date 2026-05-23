import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Plus, Eye, Edit, Calendar, MapPin } from 'lucide-react';

const bookings = [
  { id: 'BK-2401', customer: 'Acme Corp', pickup: 'Mumbai', delivery: 'Delhi', date: '2026-05-25', status: 'In Transit', amount: '₹12,500', weight: '500 kg' },
  { id: 'BK-2402', customer: 'TechStart Ltd', pickup: 'Bangalore', delivery: 'Chennai', date: '2026-05-23', status: 'Delivered', amount: '₹8,900', weight: '320 kg' },
  { id: 'BK-2403', customer: 'Global Logistics', pickup: 'Pune', delivery: 'Hyderabad', date: '2026-05-26', status: 'Pending', amount: '₹15,200', weight: '750 kg' },
  { id: 'BK-2404', customer: 'Express Freight', pickup: 'Kolkata', delivery: 'Mumbai', date: '2026-05-24', status: 'In Transit', amount: '₹10,750', weight: '420 kg' },
  { id: 'BK-2405', customer: 'Swift Cargo', pickup: 'Delhi', delivery: 'Jaipur', date: '2026-05-22', status: 'Delivered', amount: '₹6,400', weight: '280 kg' },
  { id: 'BK-2406', customer: 'Prime Transport', pickup: 'Ahmedabad', delivery: 'Surat', date: '2026-05-27', status: 'Scheduled', amount: '₹4,200', weight: '150 kg' },
  { id: 'BK-2407', customer: 'Metro Logistics', pickup: 'Chennai', delivery: 'Coimbatore', date: '2026-05-25', status: 'In Transit', amount: '₹5,800', weight: '200 kg' },
];

export function BookingManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Booking Management</h1>
          <p className="text-[#64748B] mt-1">Track and manage all shipment bookings</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Create Booking
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Total Bookings</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">189</p>
            <p className="text-sm text-[#16A34A] mt-2">+12 this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">In Transit</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">45</p>
            <p className="text-sm text-[#2563EB] mt-2">24% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Delivered</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">132</p>
            <p className="text-sm text-[#16A34A] mt-2">98% on time</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Pending</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">12</p>
            <p className="text-sm text-[#EA580C] mt-2">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" size={20} />
              <input
                type="text"
                placeholder="Search bookings..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Status</option>
                <option>Pending</option>
                <option>Scheduled</option>
                <option>In Transit</option>
                <option>Delivered</option>
              </Select>
              <Button variant="outline" size="sm">
                <Calendar size={16} className="mr-2" />
                Filter Date
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Booking ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Weight</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>{booking.customer}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin size={14} className="text-[#16A34A]" />
                      <span>{booking.pickup}</span>
                      <span className="text-[#64748B]">→</span>
                      <MapPin size={14} className="text-[#DC2626]" />
                      <span>{booking.delivery}</span>
                    </div>
                  </TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>{booking.weight}</TableCell>
                  <TableCell className="font-medium">{booking.amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        booking.status === 'Delivered'
                          ? 'success'
                          : booking.status === 'In Transit'
                          ? 'info'
                          : booking.status === 'Pending'
                          ? 'warning'
                          : 'default'
                      }
                    >
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-[#2563EB] hover:bg-blue-50 rounded">
                        <Eye size={18} />
                      </button>
                      <button className="p-1.5 text-[#16A34A] hover:bg-green-50 rounded">
                        <Edit size={18} />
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
