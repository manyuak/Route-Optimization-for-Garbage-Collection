import React from 'react';
import { NavLink } from 'react-router-dom';
import { Truck, Trash2, MapPin, BarChart3, Settings, Home, Calendar, AlertTriangle } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navItems = [
    { to: '/', icon: <Home size={20} />, label: 'Dashboard' },
    { to: '/map', icon: <MapPin size={20} />, label: 'Live Map' },
    { to: '/bins', icon: <Trash2 size={20} />, label: 'Bins' },
    { to: '/vehicles', icon: <Truck size={20} />, label: 'Vehicles' },
    { to: '/routes', icon: <Calendar size={20} />, label: 'Routes' },
    { to: '/incidents', icon: <AlertTriangle size={20} />, label: 'Incidents' },
    { to: '/analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
    { to: '/settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <div className="h-full w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Truck className="text-emerald-600" size={24} />
          <h1 className="text-xl font-bold text-gray-800">WasteWise</h1>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-2.5 rounded-md transition-colors duration-150 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <span className="mr-3">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white font-semibold">
            A
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">Admin User</p>
            <p className="text-xs text-gray-500">admin@wastewise.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;