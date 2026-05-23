import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Upload, Download, Eye, Edit, FileText, Calendar } from 'lucide-react';

const contracts = [
  { id: 'CNT-2401', customer: 'Acme Corporation', startDate: '2026-01-01', endDate: '2027-01-01', value: '₹12,50,000', status: 'Active', renewal: 'Auto-renew' },
  { id: 'CNT-2402', customer: 'TechStart Ltd', startDate: '2025-06-15', endDate: '2026-06-15', value: '₹8,75,000', status: 'Expiring Soon', renewal: 'Manual' },
  { id: 'CNT-2403', customer: 'Global Logistics', startDate: '2026-03-01', endDate: '2028-03-01', value: '₹25,00,000', status: 'Active', renewal: 'Auto-renew' },
  { id: 'CNT-2404', customer: 'Express Freight', startDate: '2025-01-01', endDate: '2026-01-01', value: '₹6,50,000', status: 'Expired', renewal: 'Manual' },
  { id: 'CNT-2405', customer: 'Swift Cargo', startDate: '2026-02-01', endDate: '2027-02-01', value: '₹15,25,000', status: 'Active', renewal: 'Auto-renew' },
  { id: 'CNT-2406', customer: 'Prime Transport', startDate: '2025-09-01', endDate: '2026-09-01', value: '₹18,90,000', status: 'Active', renewal: 'Manual' },
];

export function ContractManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Contract Management</h1>
          <p className="text-[#64748B] mt-1">Manage customer contracts and renewals</p>
        </div>
        <Button variant="primary">
          <Upload size={18} className="mr-2" />
          Upload Contract
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Total Contracts</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">48</p>
            <p className="text-sm text-[#16A34A] mt-2">+8 this quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Active Contracts</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">42</p>
            <p className="text-sm text-[#2563EB] mt-2">88% of total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Expiring Soon</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">5</p>
            <p className="text-sm text-[#EA580C] mt-2">Within 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-[#64748B]">Contract Value</p>
            <p className="text-2xl font-semibold text-[#111827] mt-2">₹8.5Cr</p>
            <p className="text-sm text-[#16A34A] mt-2">Total annual value</p>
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
                placeholder="Search contracts..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Status</option>
                <option>Active</option>
                <option>Expiring Soon</option>
                <option>Expired</option>
              </Select>
              <Select>
                <option>All Renewal Types</option>
                <option>Auto-renew</option>
                <option>Manual</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Contract ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Renewal</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract.id}>
                  <TableCell className="font-medium">{contract.id}</TableCell>
                  <TableCell>{contract.customer}</TableCell>
                  <TableCell>{contract.startDate}</TableCell>
                  <TableCell>{contract.endDate}</TableCell>
                  <TableCell className="font-medium">{contract.value}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        contract.status === 'Active'
                          ? 'success'
                          : contract.status === 'Expired'
                          ? 'danger'
                          : 'warning'
                      }
                    >
                      {contract.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={contract.renewal === 'Auto-renew' ? 'info' : 'default'}>
                      {contract.renewal}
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
                      <button className="p-1.5 text-[#64748B] hover:bg-gray-50 rounded">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Upload New Contract</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input label="Customer Name" placeholder="Select customer" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Start Date" type="date" />
                <Input label="End Date" type="date" />
              </div>
              <Input label="Contract Value" placeholder="₹0.00" />
              <Select label="Renewal Type">
                <option>Select renewal type</option>
                <option>Auto-renew</option>
                <option>Manual</option>
              </Select>
              <div>
                <label className="block text-sm font-medium text-[#111827] mb-2">
                  Contract Document
                </label>
                <div className="border-2 border-dashed border-[#E2E8F0] rounded-lg p-6 text-center hover:border-[#2563EB] transition-colors cursor-pointer">
                  <FileText className="mx-auto text-[#64748B] mb-2" size={32} />
                  <p className="text-sm text-[#64748B]">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">PDF up to 10MB</p>
                </div>
              </div>
              <Button variant="primary" className="w-full">
                <Upload size={18} className="mr-2" />
                Upload Contract
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Contract Details</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-[#111827] mb-3">Contract CNT-2401</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#64748B]">Customer</span>
                    <span className="text-sm font-medium text-[#111827]">Acme Corporation</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#64748B]">Contract Period</span>
                    <span className="text-sm font-medium text-[#111827]">1 Year</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#64748B]">Start Date</span>
                    <span className="text-sm font-medium text-[#111827]">2026-01-01</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#64748B]">End Date</span>
                    <span className="text-sm font-medium text-[#111827]">2027-01-01</span>
                  </div>
                  <div className="h-px bg-[#E2E8F0]"></div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#64748B]">Contract Value</span>
                    <span className="text-lg font-semibold text-[#111827]">₹12,50,000</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#F8FAFC] rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="text-[#2563EB]" size={20} />
                  <span className="font-medium text-[#111827]">Renewal Status</span>
                </div>
                <p className="text-sm text-[#64748B] mb-2">
                  This contract is set to auto-renew on expiry date.
                </p>
                <Badge variant="success">Active - Auto-renew Enabled</Badge>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Download size={16} className="mr-2" />
                  Download
                </Button>
                <Button variant="primary" className="flex-1">
                  <Eye size={16} className="mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
