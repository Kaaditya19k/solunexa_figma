import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Input';
import { FileText, Download, Calendar, TrendingUp, BarChart3, PieChart } from 'lucide-react';

const reportTypes = [
  { name: 'Revenue Report', description: 'Monthly revenue breakdown with GST details', icon: TrendingUp, color: 'bg-green-100 text-[#16A34A]' },
  { name: 'Booking Report', description: 'Detailed booking statistics and trends', icon: BarChart3, color: 'bg-blue-100 text-[#2563EB]' },
  { name: 'Customer Report', description: 'Customer activity and engagement metrics', icon: PieChart, color: 'bg-orange-100 text-[#EA580C]' },
  { name: 'Payment Report', description: 'Payment transactions and collection status', icon: FileText, color: 'bg-purple-100 text-purple-600' },
  { name: 'Inventory Report', description: 'Stock levels and warehouse analytics', icon: BarChart3, color: 'bg-teal-100 text-teal-600' },
  { name: 'Performance Report', description: 'Delivery performance and on-time metrics', icon: TrendingUp, color: 'bg-indigo-100 text-indigo-600' },
];

const recentReports = [
  { name: 'Monthly Revenue - May 2026', type: 'Revenue', date: '2026-05-23', size: '245 KB' },
  { name: 'Customer Activity - Q2 2026', type: 'Customer', date: '2026-05-20', size: '512 KB' },
  { name: 'Booking Analytics - May 2026', type: 'Booking', date: '2026-05-18', size: '387 KB' },
  { name: 'Payment Collection - May 2026', type: 'Payment', date: '2026-05-15', size: '198 KB' },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111827]">Reports</h1>
        <p className="text-[#64748B] mt-1">Generate and download business reports</p>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-[#111827]">Generate Report</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select label="Report Type">
              <option>Select report type</option>
              <option>Revenue Report</option>
              <option>Booking Report</option>
              <option>Customer Report</option>
              <option>Payment Report</option>
              <option>Inventory Report</option>
              <option>Performance Report</option>
            </Select>

            <Select label="Time Period">
              <option>Select period</option>
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Quarter</option>
              <option>This Year</option>
              <option>Custom Range</option>
            </Select>

            <Select label="Format">
              <option>Select format</option>
              <option>PDF</option>
              <option>Excel (XLSX)</option>
              <option>CSV</option>
            </Select>

            <div className="flex items-end">
              <Button variant="primary" className="w-full">
                <BarChart3 size={18} className="mr-2" />
                Generate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-semibold text-[#111827] mb-4">Report Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <Card key={report.name} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="py-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${report.color}`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-[#111827]">{report.name}</h3>
                      <p className="text-sm text-[#64748B] mt-1">{report.description}</p>
                      <Button variant="outline" size="sm" className="mt-4">
                        <Download size={16} className="mr-2" />
                        Generate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#111827]">Recent Reports</h3>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentReports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#F1F5F9] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="text-[#2563EB]" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-[#111827]">{report.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-[#64748B]">{report.type}</span>
                      <span className="text-[#E2E8F0]">•</span>
                      <span className="text-sm text-[#64748B] flex items-center gap-1">
                        <Calendar size={14} />
                        {report.date}
                      </span>
                      <span className="text-[#E2E8F0]">•</span>
                      <span className="text-sm text-[#64748B]">{report.size}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download size={16} className="mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Export Options</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-[#E2E8F0] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                    <FileText className="text-red-600" size={18} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">PDF Format</span>
                </div>
                <span className="text-sm text-[#64748B]">Best for printing</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-[#E2E8F0] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                    <FileText className="text-green-600" size={18} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">Excel Format</span>
                </div>
                <span className="text-sm text-[#64748B]">Editable data</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-[#E2E8F0] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <FileText className="text-[#2563EB]" size={18} />
                  </div>
                  <span className="text-sm font-medium text-[#111827]">CSV Format</span>
                </div>
                <span className="text-sm text-[#64748B]">Data import</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Scheduled Reports</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#111827]">Monthly Revenue Summary</p>
                  <p className="text-sm text-[#64748B] mt-0.5">Every 1st of month at 9:00 AM</p>
                </div>
                <label className="relative inline-block w-10 h-5">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-10 h-5 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#111827]">Weekly Booking Report</p>
                  <p className="text-sm text-[#64748B] mt-0.5">Every Monday at 8:00 AM</p>
                </div>
                <label className="relative inline-block w-10 h-5">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-10 h-5 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#111827]">Daily Payment Status</p>
                  <p className="text-sm text-[#64748B] mt-0.5">Every day at 6:00 PM</p>
                </div>
                <label className="relative inline-block w-10 h-5">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-10 h-5 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                </label>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">
              <Plus size={16} className="mr-2" />
              Add Schedule
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
