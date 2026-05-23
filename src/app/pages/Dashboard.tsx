import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { TrendingUp, Users, Package, CreditCard, Eye } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
];

const bookingData = [
  { month: 'Jan', bookings: 120 },
  { month: 'Feb', bookings: 145 },
  { month: 'Mar', bookings: 132 },
  { month: 'Apr', bookings: 168 },
  { month: 'May', bookings: 155 },
  { month: 'Jun', bookings: 189 },
];

const recentBookings = [
  { id: 'BK-2401', customer: 'Acme Corp', route: 'Mumbai → Delhi', status: 'In Transit', amount: '₹12,500' },
  { id: 'BK-2402', customer: 'TechStart Ltd', route: 'Bangalore → Chennai', status: 'Delivered', amount: '₹8,900' },
  { id: 'BK-2403', customer: 'Global Logistics', route: 'Pune → Hyderabad', status: 'Pending', amount: '₹15,200' },
  { id: 'BK-2404', customer: 'Express Freight', route: 'Kolkata → Mumbai', status: 'In Transit', amount: '₹10,750' },
  { id: 'BK-2405', customer: 'Swift Cargo', route: 'Delhi → Jaipur', status: 'Delivered', amount: '₹6,400' },
];

const kpis = [
  { label: 'Total Customers', value: '1,234', change: '+12.5%', icon: Users, color: 'bg-blue-500' },
  { label: 'Total Revenue', value: '₹67.2L', change: '+18.2%', icon: TrendingUp, color: 'bg-green-500' },
  { label: 'Total Bookings', value: '189', change: '+22.1%', icon: Package, color: 'bg-orange-500' },
  { label: 'Pending Payments', value: '₹8.9L', change: '-5.3%', icon: CreditCard, color: 'bg-red-500' },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111827]">Dashboard</h1>
        <p className="text-[#64748B] mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index}>
              <CardContent className="py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#64748B]">{kpi.label}</p>
                    <p className="text-2xl font-semibold text-[#111827] mt-2">{kpi.value}</p>
                    <p className={`text-sm mt-2 ${kpi.change.startsWith('+') ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                      {kpi.change} from last month
                    </p>
                  </div>
                  <div className={`${kpi.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Revenue Overview</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Booking Analytics</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bookingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" />
                <YAxis stroke="#64748B" />
                <Tooltip />
                <Bar dataKey="bookings" fill="#2563EB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#111827]">Recent Bookings</h3>
            <a href="/bookings" className="text-sm text-[#2563EB] hover:underline">
              View All
            </a>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Booking ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Action</TableHead>
            </TableHeader>
            <TableBody>
              {recentBookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>{booking.customer}</TableCell>
                  <TableCell>{booking.route}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        booking.status === 'Delivered'
                          ? 'success'
                          : booking.status === 'In Transit'
                          ? 'info'
                          : 'warning'
                      }
                    >
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{booking.amount}</TableCell>
                  <TableCell>
                    <button className="text-[#2563EB] hover:text-[#1E40AF] flex items-center gap-1">
                      <Eye size={16} />
                      <span className="text-sm">View</span>
                    </button>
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
