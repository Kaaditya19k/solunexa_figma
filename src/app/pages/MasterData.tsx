import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Select } from '../components/ui/Input';
import { Upload, Download, Database, Eye, Trash2, CheckCircle } from 'lucide-react';

const masterDataSets = [
  { id: 1, name: 'Customer Master', records: 1234, lastUpdated: '2026-05-23', status: 'Active', size: '245 KB' },
  { id: 2, name: 'Vehicle Master', records: 456, lastUpdated: '2026-05-22', status: 'Active', size: '128 KB' },
  { id: 3, name: 'Route Master', records: 789, lastUpdated: '2026-05-20', status: 'Active', size: '189 KB' },
  { id: 4, name: 'Warehouse Master', records: 45, lastUpdated: '2026-05-18', status: 'Active', size: '42 KB' },
  { id: 5, name: 'Driver Master', records: 312, lastUpdated: '2026-05-15', status: 'Inactive', size: '98 KB' },
  { id: 6, name: 'Product Catalog', records: 2456, lastUpdated: '2026-05-23', status: 'Active', size: '512 KB' },
];

export function MasterData() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111827]">Master Data Management</h1>
        <p className="text-[#64748B] mt-1">Upload and manage master data for the platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Total Data Sets</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">6</p>
                <p className="text-sm text-[#16A34A] mt-2">All synchronized</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Database className="text-[#2563EB]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Total Records</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">5,292</p>
                <p className="text-sm text-[#2563EB] mt-2">Across all data sets</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-[#16A34A]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Last Sync</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">Today</p>
                <p className="text-sm text-[#64748B] mt-2">2026-05-23 14:30</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Database className="text-purple-600" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-[#111827]">Upload Master Data</h3>
          <p className="text-sm text-[#64748B] mt-1">Upload Excel files to update master data</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="border-2 border-dashed border-[#E2E8F0] rounded-lg p-8 text-center hover:border-[#2563EB] transition-colors cursor-pointer">
                <Upload className="mx-auto text-[#64748B] mb-4" size={48} />
                <p className="font-medium text-[#111827] mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-[#64748B]">
                  Excel files (.xlsx, .xls) up to 50MB
                </p>
                <p className="text-xs text-[#94A3B8] mt-2">
                  Supported formats: Customer, Vehicle, Route, Warehouse, Driver, Product data
                </p>
                <Button variant="primary" className="mt-4">
                  <Upload size={18} className="mr-2" />
                  Select File
                </Button>
              </div>
            </div>

            <div>
              <div className="space-y-3">
                <Select label="Data Type">
                  <option>Select data type</option>
                  <option>Customer Master</option>
                  <option>Vehicle Master</option>
                  <option>Route Master</option>
                  <option>Warehouse Master</option>
                  <option>Driver Master</option>
                  <option>Product Catalog</option>
                </Select>

                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-3">
                    Upload Options
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="upload-mode"
                        className="w-4 h-4 text-[#2563EB] focus:ring-[#2563EB]"
                        defaultChecked
                      />
                      <span className="text-sm text-[#111827]">Replace Existing Data</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="upload-mode"
                        className="w-4 h-4 text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">Append to Existing Data</span>
                    </label>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Download size={18} className="mr-2" />
                  Download Template
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#111827]">Master Data Sets</h3>
            <Button variant="outline" size="sm">
              <Database size={16} className="mr-2" />
              Sync All
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Data Set Name</TableHead>
              <TableHead>Total Records</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead>File Size</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {masterDataSets.map((dataSet) => (
                <TableRow key={dataSet.id}>
                  <TableCell className="font-medium">{dataSet.name}</TableCell>
                  <TableCell>{dataSet.records.toLocaleString()}</TableCell>
                  <TableCell>{dataSet.lastUpdated}</TableCell>
                  <TableCell>{dataSet.size}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant={dataSet.status === 'Active' ? 'success' : 'default'}>
                        {dataSet.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 text-[#2563EB] hover:bg-blue-50 rounded">
                        <Eye size={18} />
                      </button>
                      <button className="p-1.5 text-[#16A34A] hover:bg-green-50 rounded">
                        <Download size={18} />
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Data Quality Metrics</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#111827]">Data Completeness</span>
                  <span className="text-sm font-medium text-[#111827]">95%</span>
                </div>
                <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div className="h-full bg-[#16A34A] w-[95%]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#111827]">Data Accuracy</span>
                  <span className="text-sm font-medium text-[#111827]">88%</span>
                </div>
                <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div className="h-full bg-[#2563EB] w-[88%]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#111827]">Duplicate Records</span>
                  <span className="text-sm font-medium text-[#111827]">2%</span>
                </div>
                <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div className="h-full bg-[#DC2626] w-[2%]"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Recent Updates</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-[#16A34A]" size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#111827]">
                    Product Catalog updated
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    2,456 records synced successfully
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">2026-05-23 14:30</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-[#2563EB]" size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#111827]">
                    Customer Master synced
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    1,234 records updated
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">2026-05-23 09:15</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Upload className="text-[#EA580C]" size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#111827]">
                    Vehicle Master uploaded
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    456 new records added
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">2026-05-22 16:45</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
