import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { Save, Bell, Lock, User, Globe, Mail } from 'lucide-react';

export function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111827]">Settings</h1>
        <p className="text-[#64748B] mt-1">Manage platform settings and configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="py-6">
              <nav className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white">
                  <User size={18} />
                  <span className="text-sm">General</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]">
                  <Lock size={18} />
                  <span className="text-sm">Security</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]">
                  <Bell size={18} />
                  <span className="text-sm">Notifications</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]">
                  <Globe size={18} />
                  <span className="text-sm">Access Control</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]">
                  <Mail size={18} />
                  <span className="text-sm">Email Settings</span>
                </button>
              </nav>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-[#111827]">General Settings</h3>
              <p className="text-sm text-[#64748B] mt-1">Configure basic platform settings</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Company Name" defaultValue="SoluNEXA Logistics" />
                  <Input label="Support Email" defaultValue="support@solunexa.com" type="email" />
                  <Input label="Support Phone" defaultValue="+91 98765 43210" type="tel" />
                  <Select label="Timezone">
                    <option>Asia/Kolkata (IST)</option>
                    <option>Asia/Dubai (GST)</option>
                    <option>UTC</option>
                  </Select>
                  <Select label="Currency">
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                  </Select>
                  <Select label="Date Format">
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </Select>
                </div>

                <Textarea
                  label="Company Address"
                  defaultValue="123 Business Park, Mumbai, Maharashtra 400001, India"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-[#111827]">Security Settings</h3>
              <p className="text-sm text-[#64748B] mt-1">Manage security and authentication settings</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg">
                  <div>
                    <p className="font-medium text-[#111827]">Two-Factor Authentication</p>
                    <p className="text-sm text-[#64748B] mt-1">
                      Add an extra layer of security to user accounts
                    </p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg">
                  <div>
                    <p className="font-medium text-[#111827]">Session Timeout</p>
                    <p className="text-sm text-[#64748B] mt-1">
                      Automatically log out inactive users
                    </p>
                  </div>
                  <Select className="w-32">
                    <option>15 minutes</option>
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                  </Select>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg">
                  <div>
                    <p className="font-medium text-[#111827]">Password Policy</p>
                    <p className="text-sm text-[#64748B] mt-1">
                      Enforce strong password requirements
                    </p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-[#111827]">Notification Settings</h3>
              <p className="text-sm text-[#64748B] mt-1">Configure notification preferences</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-[#E2E8F0]">
                  <div>
                    <p className="font-medium text-[#111827]">Email Notifications</p>
                    <p className="text-sm text-[#64748B] mt-0.5">Receive updates via email</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-[#E2E8F0]">
                  <div>
                    <p className="font-medium text-[#111827]">SMS Notifications</p>
                    <p className="text-sm text-[#64748B] mt-0.5">Receive critical alerts via SMS</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-[#E2E8F0]">
                  <div>
                    <p className="font-medium text-[#111827]">Push Notifications</p>
                    <p className="text-sm text-[#64748B] mt-0.5">Browser push notifications</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium text-[#111827]">Weekly Summary</p>
                    <p className="text-sm text-[#64748B] mt-0.5">Weekly performance summary email</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-[#111827]">Access Control</h3>
              <p className="text-sm text-[#64748B] mt-1">Manage platform access settings</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-3">
                      Allowed IP Addresses
                    </label>
                    <Textarea placeholder="Enter IP addresses (one per line)" rows={4} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-3">
                      Blocked IP Addresses
                    </label>
                    <Textarea placeholder="Enter IP addresses (one per line)" rows={4} />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg">
                  <div>
                    <p className="font-medium text-[#111827]">API Access</p>
                    <p className="text-sm text-[#64748B] mt-1">Enable API access for integrations</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#E2E8F0] peer-checked:bg-[#2563EB] rounded-full peer-focus:ring-2 peer-focus:ring-[#2563EB] transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline">Reset to Default</Button>
            <Button variant="primary">
              <Save size={18} className="mr-2" />
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
