import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Truck } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="flex h-screen">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#2563EB] to-[#1E40AF] items-center justify-center p-12">
        <div className="max-w-md text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Truck size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">SoluNEXA</h1>
              <p className="text-blue-100">CoLoader & Small LSP Platform</p>
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4">Streamline Your Logistics Operations</h2>
          <p className="text-lg text-blue-100 mb-6">
            Comprehensive platform for managing customers, bookings, tracking, and billing in one place.
          </p>
          <div className="space-y-4 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">✓</div>
              <span>Real-time tracking and monitoring</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">✓</div>
              <span>Automated billing and invoicing</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">✓</div>
              <span>Enterprise-grade security</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-[#F8FAFC]">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-[#E2E8F0]">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4 lg:hidden">
                <div className="w-12 h-12 bg-[#2563EB] rounded-lg flex items-center justify-center">
                  <Truck size={28} className="text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#111827]">Welcome Back</h2>
              <p className="text-[#64748B] mt-2">Sign in to your account to continue</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <Input
                type="email"
                label="Email Address"
                placeholder="admin@solunexa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                type="password"
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]" />
                  <span className="text-sm text-[#64748B]">Remember me</span>
                </label>
                <a href="#" className="text-sm text-[#2563EB] hover:underline">
                  Forgot password?
                </a>
              </div>

              <Button type="submit" variant="primary" className="w-full" size="lg">
                Sign In
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-[#64748B]">
                Don't have an account?{' '}
                <a href="#" className="text-[#2563EB] hover:underline">
                  Contact Administrator
                </a>
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-[#64748B] mt-6">
            © 2026 SoluNEXA. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
