import { Outlet, Link, useLocation } from 'react-router-dom';
import { Settings, Bell, Search, Menu } from 'lucide-react';

export function MainLayout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Overview' },
    { path: '/policy', label: 'Policy & Trade' },
    { path: '/government', label: 'Government' },
    { path: '/holdings', label: 'Holdings' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-900 flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button className="p-2 mr-2 text-gray-500 hover:text-gray-900 md:hidden">
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 bg-brand-navy rounded-md flex items-center justify-center mr-3 shadow-sm">
                  <span className="text-white font-serif font-bold text-lg">T</span>
                </div>
                <span className="font-serif font-bold text-xl tracking-tight hidden sm:block">TrumpTracker</span>
              </div>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'border-brand-red text-gray-900'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-brand-red ring-2 ring-white" />
              </button>
              <div className="h-8 w-8 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center overflow-hidden">
                <Settings className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-6 h-6 bg-brand-navy rounded flex items-center justify-center mr-2">
                <span className="text-white font-serif font-bold text-xs">T</span>
              </div>
              <span className="text-sm font-medium text-gray-900">TrumpTracker</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-900">Data Sources</a>
              <a href="#" className="hover:text-gray-900">Methodology</a>
              <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            </div>
          </div>
          <div className="mt-4 text-center md:text-left text-xs text-gray-400">
            &copy; {new Date().getFullYear()} TrumpTracker. All rights reserved. Data is for informational purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
