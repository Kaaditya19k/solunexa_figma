import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableHead, TableBody, TableRow, TableCell } from '../components/ui/Table';
import { Input, Select } from '../components/ui/Input';
import { Search, Plus, Package, AlertTriangle, TrendingDown } from 'lucide-react';

const inventoryItems = [
  { id: 1, item: 'Packaging Boxes (Large)', sku: 'BOX-L-001', warehouse: 'Mumbai Warehouse', quantity: 450, minStock: 200, status: 'In Stock', lastUpdated: '2026-05-23' },
  { id: 2, item: 'Packaging Boxes (Medium)', sku: 'BOX-M-001', warehouse: 'Delhi Hub', quantity: 180, minStock: 150, status: 'Low Stock', lastUpdated: '2026-05-22' },
  { id: 3, item: 'Bubble Wrap Rolls', sku: 'BUB-001', warehouse: 'Bangalore Center', quantity: 0, minStock: 50, status: 'Out Of Stock', lastUpdated: '2026-05-20' },
  { id: 4, item: 'Pallet Jacks', sku: 'EQP-PJ-001', warehouse: 'Mumbai Warehouse', quantity: 15, minStock: 10, status: 'In Stock', lastUpdated: '2026-05-23' },
  { id: 5, item: 'Strapping Tape', sku: 'TAP-STR-001', warehouse: 'Pune Facility', quantity: 320, minStock: 100, status: 'In Stock', lastUpdated: '2026-05-23' },
  { id: 6, item: 'Stretch Film', sku: 'FLM-STR-001', warehouse: 'Delhi Hub', quantity: 85, minStock: 80, status: 'Low Stock', lastUpdated: '2026-05-21' },
  { id: 7, item: 'Cargo Straps', sku: 'STR-CRG-001', warehouse: 'Chennai Port', quantity: 142, minStock: 50, status: 'In Stock', lastUpdated: '2026-05-23' },
];

export function Inventory() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Inventory Management</h1>
          <p className="text-[#64748B] mt-1">Track and manage warehouse inventory</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" />
          Add Item
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Total Items</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">1,192</p>
                <p className="text-sm text-[#16A34A] mt-2">Across 5 warehouses</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="text-[#2563EB]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">In Stock</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">927</p>
                <p className="text-sm text-[#16A34A] mt-2">78% of inventory</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Package className="text-[#16A34A]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Low Stock</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">265</p>
                <p className="text-sm text-[#EA580C] mt-2">Below minimum level</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="text-[#EA580C]" size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#64748B]">Out Of Stock</p>
                <p className="text-2xl font-semibold text-[#111827] mt-2">35</p>
                <p className="text-sm text-[#DC2626] mt-2">Requires reorder</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <TrendingDown className="text-[#DC2626]" size={24} />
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
                placeholder="Search inventory..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <option>All Warehouses</option>
                <option>Mumbai Warehouse</option>
                <option>Delhi Hub</option>
                <option>Bangalore Center</option>
                <option>Pune Facility</option>
                <option>Chennai Port</option>
              </Select>
              <Select>
                <option>All Status</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out Of Stock</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableHead>Item Name</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Warehouse</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Min Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead>Actions</TableHead>
            </TableHeader>
            <TableBody>
              {inventoryItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.item}</TableCell>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{item.warehouse}</TableCell>
                  <TableCell>
                    <span className={item.quantity === 0 ? 'text-[#DC2626] font-medium' : ''}>
                      {item.quantity}
                    </span>
                  </TableCell>
                  <TableCell>{item.minStock}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === 'In Stock'
                          ? 'success'
                          : item.status === 'Low Stock'
                          ? 'warning'
                          : 'danger'
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.lastUpdated}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <label className="relative inline-block w-10 h-5">
                        <input
                          type="checkbox"
                          defaultChecked={item.status !== 'Out Of Stock'}
                          className="sr-only peer"
                        />
                        <div className="w-10 h-5 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                      </label>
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
            <h3 className="font-semibold text-[#111827]">Items Requiring Attention</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {inventoryItems
                .filter((item) => item.status !== 'In Stock')
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          item.status === 'Out Of Stock'
                            ? 'bg-red-100'
                            : 'bg-orange-100'
                        }`}
                      >
                        <Package
                          className={
                            item.status === 'Out Of Stock'
                              ? 'text-[#DC2626]'
                              : 'text-[#EA580C]'
                          }
                          size={20}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-[#111827]">{item.item}</p>
                        <p className="text-sm text-[#64748B]">{item.warehouse}</p>
                      </div>
                    </div>
                    <Badge
                      variant={item.status === 'Out Of Stock' ? 'danger' : 'warning'}
                    >
                      {item.status}
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Warehouse Distribution</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#111827]">Mumbai Warehouse</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#2563EB] w-[85%]"></div>
                  </div>
                  <span className="text-sm font-medium text-[#111827] w-12">465</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#111827]">Delhi Hub</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#2563EB] w-[65%]"></div>
                  </div>
                  <span className="text-sm font-medium text-[#111827] w-12">265</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#111827]">Bangalore Center</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#2563EB] w-[55%]"></div>
                  </div>
                  <span className="text-sm font-medium text-[#111827] w-12">198</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#111827]">Pune Facility</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#2563EB] w-[45%]"></div>
                  </div>
                  <span className="text-sm font-medium text-[#111827] w-12">156</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#111827]">Chennai Port</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#2563EB] w-[25%]"></div>
                  </div>
                  <span className="text-sm font-medium text-[#111827] w-12">108</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
