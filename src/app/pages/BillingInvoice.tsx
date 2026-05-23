import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Download, Eye, Plus, FileText } from 'lucide-react';

const invoices = [
  { id: 'INV-2401', customer: 'Acme Corp', date: '2026-05-20', dueDate: '2026-06-19', amount: '₹45,600', gst: '₹8,208', total: '₹53,808', status: 'Paid' },
  { id: 'INV-2402', customer: 'TechStart Ltd', date: '2026-05-18', dueDate: '2026-06-17', amount: '₹32,400', gst: '₹5,832', total: '₹38,232', status: 'Pending' },
  { id: 'INV-2403', customer: 'Global Logistics', date: '2026-05-22', dueDate: '2026-06-21', amount: '₹78,900', gst: '₹14,202', total: '₹93,102', status: 'Paid' },
  { id: 'INV-2404', customer: 'Express Freight', date: '2026-05-15', dueDate: '2026-06-14', amount: '₹21,500', gst: '₹3,870', total: '₹25,370', status: 'Overdue' },
  { id: 'INV-2405', customer: 'Swift Cargo', date: '2026-05-21', dueDate: '2026-06-20', amount: '₹54,300', gst: '₹9,774', total: '₹64,074', status: 'Paid' },
  { id: 'INV-2406', customer: 'Prime Transport', date: '2026-05-19', dueDate: '2026-06-18', amount: '₹67,800', gst: '₹12,204', total: '₹80,004', status: 'Pending' },
];

export function BillingInvoice() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Billing & Invoices</h1>
          <p className="text-[#64748B] mt-1">Manage invoices and billing information</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Create Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Total Invoiced</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">₹3.54L</p>
            <p className="text-sm text-[#16A34A] mt-2">+18% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Paid Invoices</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">₹1.97L</p>
            <p className="text-sm text-[#16A34A] mt-2">56% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Pending Invoices</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">₹1.18L</p>
            <p className="text-sm text-[#EA580C] mt-2">33% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Overdue</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">₹25,370</p>
            <p className="text-sm text-[#DC2626] mt-2">1 invoice overdue</p>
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
                placeholder="Search invoices..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Status</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Overdue</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>GST (18%)</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.customer}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.dueDate}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>{invoice.gst}</TableCell>
                  <TableCell className="font-medium">{invoice.total}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        invoice.status === 'Paid'
                          ? 'success'
                          : invoice.status === 'Overdue'
                          ? 'danger'
                          : 'warning'
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-[#2563EB] hover:bg-blue-50 rounded">
                        <Eye size={18} />
                      </button>
                      <button className="p-1.5 text-[#16A34A] hover:bg-green-50 rounded">
                        <Download size={18} />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-[#111827]">Invoice Summary</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium text-[#111827] mb-4">Recent Invoice (INV-2401)</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Subtotal</span>
                  <span className="font-medium text-[#111827]">₹45,600</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">GST (18%)</span>
                  <span className="font-medium text-[#111827]">₹8,208</span>
                </div>
                <div className="h-px bg-[#E2E8F0]"></div>
                <div className="flex justify-between">
                  <span className="font-medium text-[#111827]">Total Amount</span>
                  <span className="text-xl font-semibold text-[#111827]">₹53,808</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-6">
                <FileText size={18} className="mr-2" />
                View Full Invoice
              </Button>
            </div>

            <div className="bg-[#F8FAFC] rounded-lg p-6">
              <h4 className="font-medium text-[#111827] mb-4">Payment Terms</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-[#64748B]">Payment due within 30 days of invoice date</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-[#64748B]">GST included as per Indian tax regulations</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <span className="text-[#64748B]">Late payment may incur additional charges</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
