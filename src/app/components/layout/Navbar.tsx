import { Bell, Search } from 'lucide-react';

export function Navbar() {
  return (
    <header className="bg-white border-b border-[#E2E8F0] px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" size={20} />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 ml-4">
          <button className="relative p-2 text-[#64748B] hover:text-[#111827] hover:bg-[#F1F5F9] rounded-lg transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#DC2626] rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-[#E2E8F0]">
            <div className="text-right">
              <p className="text-sm font-medium text-[#111827]">Admin User</p>
              <p className="text-xs text-[#64748B]">admin@solunexa.com</p>
            </div>
            <div className="w-10 h-10 bg-[#2563EB] rounded-full flex items-center justify-center text-white font-medium">
              AU
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
