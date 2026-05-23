import { Link } from 'react-router';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { ArrowLeft, Upload } from 'lucide-react';

export function CreateCustomer() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/customers">
          <Button variant="outline" size="sm">
            <ArrowLeft size={18} className="mr-2" />
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-[#111827]">Create New Customer</h1>
          <p className="text-[#64748B] mt-1">Add a new customer to the platform</p>
        </div>
      </div>

      <form className="space-y-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Company Information</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Company Name" placeholder="Enter company name" required />
              <Input label="Email Address" type="email" placeholder="company@example.com" required />
              <Input label="Phone Number" type="tel" placeholder="+91 98765 43210" required />
              <Input label="Website" placeholder="https://example.com" />
              <div className="md:col-span-2">
                <Textarea label="Address" placeholder="Enter complete address" rows={3} required />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Tax & Compliance</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input label="GST Number" placeholder="GST123456789" required />
              <Input label="PAN Number" placeholder="ABCDE1234F" required />
              <Input label="Aadhar Number" placeholder="1234 5678 9012" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Payment & Contract</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="Payment Terms" required>
                <option>Select payment terms</option>
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Net 45</option>
                <option>Net 60</option>
                <option>Immediate</option>
              </Select>
              <div>
                <label className="block text-sm font-medium text-[#111827] mb-1.5">
                  Contract Upload
                </label>
                <div className="border-2 border-dashed border-[#E2E8F0] rounded-lg p-6 text-center hover:border-[#2563EB] transition-colors cursor-pointer">
                  <Upload className="mx-auto text-[#64748B] mb-2" size={32} />
                  <p className="text-sm text-[#64748B]">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">PDF, DOC up to 10MB</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Platform Access</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="Customer Type" required>
                <option>Select customer type</option>
                <option>CoLoader</option>
                <option>Small LSP</option>
                <option>Enterprise</option>
              </Select>
              <Input label="Maximum Users" type="number" placeholder="10" required />

              <div>
                <label className="block text-sm font-medium text-[#111827] mb-3">
                  Access Type
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]" />
                    <span className="text-sm text-[#111827]">Mobile App Access</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]" defaultChecked />
                    <span className="text-sm text-[#111827]">Web Portal Access</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] mb-3">
                  Features
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]" defaultChecked />
                    <span className="text-sm text-[#111827]">QR Code Tracking</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]" defaultChecked />
                    <span className="text-sm text-[#111827]">Real-time Notifications</span>
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Link to="/customers">
            <Button variant="outline">Cancel</Button>
          </Link>
          <Button variant="primary" type="submit">Create Customer</Button>
        </div>
      </form>
    </div>
  );
}
