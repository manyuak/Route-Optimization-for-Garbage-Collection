import React, { useState } from 'react';
import { Search, Filter, AlertTriangle } from 'lucide-react';
import { Vehicle, VehicleStatus, VehicleType } from '../../types';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';

interface VehicleListProps {
  vehicles: Vehicle[];
  onSelectVehicle?: (vehicle: Vehicle) => void;
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicles, onSelectVehicle }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<VehicleStatus | 'all'>('all');
  const [filterType, setFilterType] = useState<VehicleType | 'all'>('all');
  
  // Filter vehicles
  const filteredVehicles = vehicles
    .filter(vehicle => 
      (filterStatus === 'all' || vehicle.status === filterStatus) &&
      (filterType === 'all' || vehicle.type === filterType) &&
      (vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
       vehicle.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
       (vehicle.driver && vehicle.driver.toLowerCase().includes(searchTerm.toLowerCase())))
    );
  
  const getStatusVariant = (status: VehicleStatus) => {
    switch (status) {
      case VehicleStatus.AVAILABLE:
        return 'success';
      case VehicleStatus.ON_ROUTE:
        return 'primary';
      case VehicleStatus.MAINTENANCE:
        return 'warning';
      case VehicleStatus.FULL:
        return 'danger';
      default:
        return 'info';
    }
  };
  
  const getCapacityVariant = (current: number, total: number) => {
    const percentage = (current / total) * 100;
    if (percentage > 85) return 'danger';
    if (percentage > 60) return 'warning';
    return 'primary';
  };
  
  const getFuelVariant = (level: number) => {
    if (level < 20) return 'danger';
    if (level < 40) return 'warning';
    return 'success';
  };
  
  return (
    <Card className="h-full flex flex-col">
      <div className="flex flex-col lg:flex-row gap-3 mb-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
          <input
            type="text"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5"
            placeholder="Search vehicles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <select
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as VehicleStatus | 'all')}
            >
              <option value="all">All Statuses</option>
              <option value={VehicleStatus.AVAILABLE}>Available</option>
              <option value={VehicleStatus.ON_ROUTE}>On Route</option>
              <option value={VehicleStatus.MAINTENANCE}>Maintenance</option>
              <option value={VehicleStatus.FULL}>Full</option>
            </select>
          </div>
          
          <div className="relative">
            <select
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as VehicleType | 'all')}
            >
              <option value="all">All Types</option>
              <option value={VehicleType.STANDARD}>Standard</option>
              <option value={VehicleType.COMPACTOR}>Compactor</option>
              <option value={VehicleType.RECYCLING}>Recycling</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-grow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Vehicle
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Driver
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Capacity
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fuel
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Alerts
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredVehicles.map((vehicle) => (
              <tr 
                key={vehicle.id} 
                className="hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                onClick={() => onSelectVehicle && onSelectVehicle(vehicle)}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{vehicle.name}</div>
                      <div className="text-sm text-gray-500">{vehicle.licensePlate}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {vehicle.driver || 'Unassigned'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant={getStatusVariant(vehicle.status)}>
                    {vehicle.status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-32">
                    <ProgressBar 
                      value={vehicle.currentCapacity}
                      max={vehicle.capacity}
                      variant={getCapacityVariant(vehicle.currentCapacity, vehicle.capacity)}
                      size="sm"
                      label={`${vehicle.currentCapacity}/${vehicle.capacity} m³`}
                      showValue={false}
                    />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-32">
                    <ProgressBar 
                      value={vehicle.fuelLevel}
                      variant={getFuelVariant(vehicle.fuelLevel)}
                      size="sm"
                    />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {(vehicle.fuelLevel < 20 || vehicle.currentCapacity / vehicle.capacity > 0.9) && (
                    <div className="flex items-center text-red-500">
                      <AlertTriangle size={16} className="mr-1" />
                      {vehicle.fuelLevel < 20 ? 'Low fuel' : 'Near capacity'}
                    </div>
                  )}
                  {vehicle.status === VehicleStatus.MAINTENANCE && (
                    <div className="flex items-center text-amber-500">
                      <AlertTriangle size={16} className="mr-1" />
                      Maintenance required
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-sm text-gray-500">
        Showing {filteredVehicles.length} of {vehicles.length} vehicles
      </div>
    </Card>
  );
};

export default VehicleList;