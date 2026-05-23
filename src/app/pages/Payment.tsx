import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Download, CreditCard, TrendingUp } from 'lucide-react';

const payments = [
  { id: 'PAY-5201', invoice: 'INV-2401', customer: 'Acme Corp', date: '2026-05-21', amount: '₹53,808', method: 'Bank Transfer', status: 'Success' },
  { id: 'PAY-5202', invoice: 'INV-2403', customer: 'Global Logistics', date: '2026-05-23', amount: '₹93,102', method: 'UPI', status: 'Success' },
  { id: 'PAY-5203', invoice: 'INV-2405', customer: 'Swift Cargo', date: '2026-05-22', amount: '₹64,074', method: 'Credit Card', status: 'Success' },
  { id: 'PAY-5204', invoice: 'INV-2402', customer: 'TechStart Ltd', date: '2026-05-20', amount: '₹38,232', method: 'Bank Transfer', status: 'Pending' },
  { id: 'PAY-5205', invoice: 'INV-2406', customer: 'Prime Transport', date: '2026-05-19', amount: '₹80,004', method: 'Cheque', status: 'Processing' },
  { id: 'PAY-5206', invoice: 'INV-2404', customer: 'Express Freight', date: '2026-05-15', amount: '₹25,370', method: 'Bank Transfer', status: 'Failed' },
];

export function Payment() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111827]">Payment Management</h1>
        <p className="text-[#64748B] mt-1">Track and manage all payment transactions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Total Received</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">₹2.10L</p>
                <p className="text-sm text-[#16A34A] mt-2">+24% this month</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-[#16A34A]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Pending Payments</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">₹38,232</p>
                <p className="text-sm text-[#EA580C] mt-2">1 transaction</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <CreditCard className="text-[#EA580C]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Processing</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">₹80,004</p>
                <p className="text-sm text-[#2563EB] mt-2">Under verification</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="text-[#2563EB]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Failed Payments</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">₹25,370</p>
                <p className="text-sm text-[#DC2626] mt-2">Needs attention</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <CreditCard className="text-[#DC2626]" size={24} />
              </div>
            </div>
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
                placeholder="Search payments..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Status</option>
                <option>Success</option>
                <option>Pending</option>
                <option>Processing</option>
                <option>Failed</option>
              </Select>
              <Select>
                <option>All Methods</option>
                <option>Bank Transfer</option>
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Cheque</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Payment ID</TableHead>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{payment.invoice}</TableCell>
                  <TableCell>{payment.customer}</TableCell>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell className="font-medium">{payment.amount}</TableCell>
                  <TableCell>
                    <Badge variant="default">{payment.method}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        payment.status === 'Success'
                          ? 'success'
                          : payment.status === 'Failed'
                          ? 'danger'
                          : payment.status === 'Pending'
                          ? 'warning'
                          : 'info'
                      }
                    >
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <button className="p-1.5 text-[#2563EB] hover:bg-blue-50 rounded flex items-center gap-1">
                      <Download size={18} />
                      <span className="text-sm">Receipt</span>
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Payment Methods Distribution</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                    <CreditCard className="text-[#2563EB]" size={20} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">Bank Transfer</span>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#111827]">45%</p>
                  <p className="text-xs text-[#64748B]">₹94,500</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded flex items-center justify-center">
                    <CreditCard className="text-[#16A34A]" size={20} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">UPI</span>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#111827]">30%</p>
                  <p className="text-xs text-[#64748B]">₹63,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded flex items-center justify-center">
                    <CreditCard className="text-[#EA580C]" size={20} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">Credit Card</span>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#111827]">20%</p>
                  <p className="text-xs text-[#64748B]">₹42,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                    <CreditCard className="text-[#64748B]" size={20} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">Cheque</span>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#111827]">5%</p>
                  <p className="text-xs text-[#64748B]">₹10,500</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Recent Transactions</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payments.slice(0, 4).map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg">
                  <div>
                    <p className="font-medium text-[#111827]">{payment.customer}</p>
                    <p className="text-sm text-[#64748B] mt-0.5">{payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-[#111827]">{payment.amount}</p>
                    <Badge
                      variant={
                        payment.status === 'Success'
                          ? 'success'
                          : payment.status === 'Failed'
                          ? 'danger'
                          : 'warning'
                      }
                      className="mt-1"
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
