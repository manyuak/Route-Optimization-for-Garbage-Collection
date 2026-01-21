import React, { useState } from 'react';
import { PlusCircle, Download, PenTool as Tool, Fuel, FileBarChart, Truck } from 'lucide-react';
import VehicleList from '../components/vehicles/VehicleList';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import { vehicles, routes } from '../data/sampleData';
import { Vehicle } from '../types';

const Vehicles: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  
  const handleSelectVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(selectedVehicle?.id === vehicle.id ? null : vehicle);
  };
  
  const getVehicleRoutes = (vehicleId: string) => {
    return routes.filter(route => route.vehicleId === vehicleId);
  };
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Vehicle Fleet Management</h1>
        
        <div className="flex gap-2">
          <Button variant="ghost" icon={<Download size={16} />}>
            Export
          </Button>
          <Button variant="primary" icon={<PlusCircle size={16} />}>
            Add Vehicle
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VehicleList vehicles={vehicles} onSelectVehicle={handleSelectVehicle} />
        </div>
        
        <div>
          {selectedVehicle ? (
            <div className="space-y-6">
              <Card title="Vehicle Details">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedVehicle.name}</h3>
                    <p className="text-sm text-gray-500">{selectedVehicle.licensePlate}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Type</p>
                      <p className="font-medium">{selectedVehicle.type.charAt(0).toUpperCase() + selectedVehicle.type.slice(1)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Status</p>
                      <p className="font-medium">{selectedVehicle.status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Driver</p>
                      <p className="font-medium">{selectedVehicle.driver || 'Unassigned'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Next Maintenance</p>
                      <p className="font-medium">{formatDate(selectedVehicle.maintenanceDate)}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Capacity Usage</p>
                    <ProgressBar 
                      value={selectedVehicle.currentCapacity}
                      max={selectedVehicle.capacity}
                      label={`${selectedVehicle.currentCapacity}/${selectedVehicle.capacity} m³`}
                      showValue={false}
                    />
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Fuel Level</p>
                    <ProgressBar 
                      value={selectedVehicle.fuelLevel}
                      variant={selectedVehicle.fuelLevel < 20 ? 'danger' : selectedVehicle.fuelLevel < 40 ? 'warning' : 'success'}
                    />
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-2">
                    <Button size="sm" variant="secondary" icon={<Tool size={14} />}>Maintenance</Button>
                    <Button size="sm" variant="secondary" icon={<Fuel size={14} />}>Refuel</Button>
                    <Button size="sm" variant="secondary" icon={<FileBarChart size={14} />}>History</Button>
                  </div>
                </div>
              </Card>
              
              <Card title="Recent Routes">
                {getVehicleRoutes(selectedVehicle.id).length > 0 ? (
                  <div className="space-y-3">
                    {getVehicleRoutes(selectedVehicle.id).slice(0, 3).map(route => (
                      <div key={route.id} className="p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                        <div className="flex justify-between">
                          <div className="font-medium">{new Date(route.date).toLocaleDateString()}</div>
                          <div className="text-sm text-gray-500">{route.stops.length} stops</div>
                        </div>
                        <div className="text-sm text-gray-500">{route.distance.toFixed(1)} km • {route.estimatedDuration} min</div>
                        <div className="mt-1 text-xs">
                          <span className={`px-2 py-0.5 rounded-full ${
                            route.status === 'completed' ? 'bg-green-100 text-green-800' :
                            route.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                            route.status === 'planned' ? 'bg-purple-100 text-purple-800' : 
                            'bg-red-100 text-red-800'
                          }`}>
                            {route.status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    No recent routes for this vehicle
                  </div>
                )}
              </Card>
            </div>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <div className="text-center p-6">
                <Truck size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No Vehicle Selected</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Select a vehicle from the list to view its details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Vehicles;