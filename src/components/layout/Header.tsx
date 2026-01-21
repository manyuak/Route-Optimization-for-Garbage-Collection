import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import Button from '../ui/Button';

interface HeaderProps {
  toggleSidebar: () => void;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, title }) => {
  return (
    <header className="bg-white h-16 px-4 border-b border-gray-200 flex items-center justify-between">
      <div className="flex items-center lg:hidden">
        <Button
          variant="ghost"
          onClick={toggleSidebar}
          icon={<Menu size={20} />}
          aria-label="Toggle sidebar"
          className="md:hidden"
        />
        <h1 className="text-xl font-semibold text-gray-800 ml-2">{title}</h1>
      </div>
      
      <div className="hidden lg:block">
        <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search..."
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full pl-10 p-2.5"
          />
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
        </div>
        
        <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
            3
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;