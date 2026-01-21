import React, { useState } from 'react';
import { Filter, Map as MapIcon, Layers, AlertTriangle } from 'lucide-react';
import MapComponent from '../components/maps/MapContainer';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { bins, vehicles, routes, trafficConditions } from '../data/sampleData';
import { Route } from '../types';

const LiveMap: React.FC = () => {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [showBins, setShowBins] = useState(true);
  const [showVehicles, setShowVehicles] = useState(true);
  const [showTraffic, setShowTraffic] = useState(true);
  
  const activeRoutes = routes.filter(route => route.status === 'in_progress');
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Live Operations Map</h1>
        
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={showBins ? 'primary' : 'ghost'} 
            size="sm"
            onClick={() => setShowBins(!showBins)}
            icon={<Layers size={16} />}
          >
            Bins
          </Button>
          <Button 
            variant={showVehicles ? 'primary' : 'ghost'} 
            size="sm"
            onClick={() => setShowVehicles(!showVehicles)}
            icon={<MapIcon size={16} />}
          >
            Vehicles
          </Button>
          <Button 
            variant={showTraffic ? 'primary' : 'ghost'} 
            size="sm"
            onClick={() => setShowTraffic(!showTraffic)}
            icon={<AlertTriangle size={16} />}
          >
            Traffic
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            icon={<Filter size={16} />}
          >
            More Filters
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 h-[calc(100vh-240px)]">
          <MapComponent
            bins={showBins ? bins : []}
            vehicles={showVehicles ? vehicles : []}
            routes={routes}
            trafficConditions={showTraffic ? trafficConditions : []}
            selectedRoute={selectedRoute}
          />
        </div>
        
        <div>
          <Card title="Active Routes">
            <div className="overflow-y-auto max-h-[calc(100vh-320px)]">
              <div className="space-y-3">
                {activeRoutes.length > 0 ? (
                  activeRoutes.map(route => {
                    const vehicle = vehicles.find(v => v.id === route.vehicleId);
                    return (
                      <div 
                        key={route.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedRoute?.id === route.id 
                            ? 'bg-emerald-50 border-emerald-300'
                            : 'bg-white hover:bg-gray-50 border-gray-200'
                        }`}
                        onClick={() => setSelectedRoute(selectedRoute?.id === route.id ? null : route)}
                      >
                        <div className="font-medium text-gray-900">{vehicle?.name || 'Unknown Vehicle'}</div>
                        <div className="text-sm text-gray-500">
                          {route.stops.length} stops • {route.distance.toFixed(1)} km
                        </div>
                        <div className="mt-2 flex justify-between items-center">
                          <div className="text-xs text-gray-500">
                            Stops completed: {route.stops.filter(s => s.status === 'completed').length}/{route.stops.length}
                          </div>
                          <div className="text-xs font-medium text-emerald-600">
                            View
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    No active routes at this time
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;