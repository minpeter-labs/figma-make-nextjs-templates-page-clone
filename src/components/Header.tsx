import { ChevronDown, User } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center">
              <svg className="h-6 w-6 text-black" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 19.777h20L12 2z"/>
              </svg>
              <span className="ml-2 text-black">Vercel</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Products</span>
              <ChevronDown className="h-4 w-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Solutions</span>
              <ChevronDown className="h-4 w-4" />
            </div>
            <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span>Resources</span>
              <ChevronDown className="h-4 w-4" />
            </div>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Enterprise</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Docs</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Pricing</span>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Contact</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Dashboard</span>
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="h-4 w-4 text-gray-700" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}