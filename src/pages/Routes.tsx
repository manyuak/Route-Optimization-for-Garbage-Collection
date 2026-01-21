import React, { useState } from 'react';
import { PlusCircle, Download, Map, AlertCircle } from 'lucide-react';
import RouteList from '../components/routes/RouteList';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { routes, vehicles, bins } from '../data/sampleData';
import { Route, RouteStop } from '../types';
import MapComponent from '../components/maps/MapContainer';

const Routes: React.FC = () => {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  
  const getVehicleName = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    return vehicle ? vehicle.name : 'Unknown Vehicle';
  };
  
  const getBinAddress = (binId: string) => {
    const bin = bins.find(b => b.id === binId);
    return bin ? bin.address : 'Unknown Address';
  };
  
  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  const getStopStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'skipped':
        return <Badge variant="danger">Skipped</Badge>;
      default:
        return <Badge variant="info">Unknown</Badge>;
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Route Management</h1>
        
        <div className="flex gap-2">
          <Button variant="ghost" icon={<Download size={16} />}>
            Export
          </Button>
          <Button variant="primary" icon={<PlusCircle size={16} />}>
            Create Route
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RouteList 
            routes={routes} 
            vehicles={vehicles} 
            onSelectRoute={setSelectedRoute} 
          />
        </div>
        
        <div>
          {selectedRoute ? (
            <div className="space-y-6">
              <Card title="Route Details">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Route {selectedRoute.id}</h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">{formatDate(selectedRoute.date)}</span>
                      <Badge variant={
                        selectedRoute.status === 'planned' ? 'secondary' :
                        selectedRoute.status === 'in_progress' ? 'primary' :
                        selectedRoute.status === 'completed' ? 'success' : 'danger'
                      }>
                        {selectedRoute.status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Vehicle</p>
                      <p className="font-medium">{getVehicleName(selectedRoute.vehicleId)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Start Time</p>
                      <p className="font-medium">{formatTime(selectedRoute.startTime)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Stops</p>
                      <p className="font-medium">{selectedRoute.stops.length}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Distance</p>
                      <p className="font-medium">{selectedRoute.distance.toFixed(1)} km</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Estimated Duration</p>
                      <p className="font-medium">{selectedRoute.estimatedDuration} min</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Fuel Consumption</p>
                      <p className="font-medium">{selectedRoute.fuelConsumption.toFixed(1)} L</p>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-2">
                    <Button size="sm" variant="secondary" icon={<Map size={14} />}>View on Map</Button>
                    {selectedRoute.status === 'planned' && (
                      <Button size="sm" variant="danger" icon={<AlertCircle size={14} />}>Cancel Route</Button>
                    )}
                  </div>
                </div>
              </Card>
              
              <div className="h-64">
                <MapComponent
                  bins={selectedRoute.stops.map(stop => {
                    const bin = bins.find(b => b.id === stop.binId);
                    return bin!;
                  }).filter(Boolean)}
                  vehicles={[vehicles.find(v => v.id === selectedRoute.vehicleId)!].filter(Boolean)}
                  routes={[selectedRoute]}
                  trafficConditions={[]}
                  selectedRoute={selectedRoute}
                />
              </div>
              
              <Card title="Stops">
                <div className="overflow-y-auto max-h-64">
                  <div className="space-y-2">
                    {selectedRoute.stops.map((stop: RouteStop, index: number) => (
                      <div key={stop.binId} className="p-3 rounded-lg border border-gray-200">
                        <div className="flex justify-between">
                          <div className="font-medium">Stop #{index + 1}</div>
                          {getStopStatusBadge(stop.status)}
                        </div>
                        <div className="text-sm text-gray-500">{getBinAddress(stop.binId)}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          Arrival: {formatTime(stop.arrivalTime)} • Est. Weight: {stop.estimatedWeight} kg
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <div className="text-center p-6">
                <Map size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No Route Selected</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Select a route from the list to view its details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Routes;