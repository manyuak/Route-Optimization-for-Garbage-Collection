import React from 'react';
import { Bin, Vehicle, Route } from '../../types';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

interface StatusSummaryProps {
  bins: Bin[];
  vehicles: Vehicle[];
  routes: Route[];
}

const StatusSummary: React.FC<StatusSummaryProps> = ({ bins, vehicles, routes }) => {
  // Calculate bin statistics
  const binsByFillLevel = {
    critical: bins.filter(bin => bin.fillLevel > 85).length,
    high: bins.filter(bin => bin.fillLevel > 60 && bin.fillLevel <= 85).length,
    medium: bins.filter(bin => bin.fillLevel > 30 && bin.fillLevel <= 60).length,
    low: bins.filter(bin => bin.fillLevel <= 30).length
  };
  
  const binsByType = {
    general: bins.filter(bin => bin.type === 'general').length,
    recycling: bins.filter(bin => bin.type === 'recycling').length,
    organic: bins.filter(bin => bin.type === 'organic').length
  };
  
  // Calculate vehicle statistics
  const vehiclesByStatus = {
    available: vehicles.filter(v => v.status === 'available').length,
    onRoute: vehicles.filter(v => v.status === 'on_route').length,
    maintenance: vehicles.filter(v => v.status === 'maintenance').length,
    full: vehicles.filter(v => v.status === 'full').length
  };
  
  // Calculate route statistics
  const routesByStatus = {
    planned: routes.filter(r => r.status === 'planned').length,
    inProgress: routes.filter(r => r.status === 'in_progress').length,
    completed: routes.filter(r => r.status === 'completed').length,
    cancelled: routes.filter(r => r.status === 'cancelled').length
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card title="Bin Status">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">By Fill Level</p>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Critical (&gt;85%)</span>
                  <span>{binsByFillLevel.critical} bins</span>
                </div>
                <ProgressBar 
                  value={binsByFillLevel.critical} 
                  max={bins.length} 
                  variant="danger" 
                  size="sm" 
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>High (61-85%)</span>
                  <span>{binsByFillLevel.high} bins</span>
                </div>
                <ProgressBar 
                  value={binsByFillLevel.high} 
                  max={bins.length} 
                  variant="warning" 
                  size="sm" 
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Medium (31-60%)</span>
                  <span>{binsByFillLevel.medium} bins</span>
                </div>
                <ProgressBar 
                  value={binsByFillLevel.medium} 
                  max={bins.length} 
                  variant="primary" 
                  size="sm" 
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Low (0-30%)</span>
                  <span>{binsByFillLevel.low} bins</span>
                </div>
                <ProgressBar 
                  value={binsByFillLevel.low} 
                  max={bins.length} 
                  variant="success" 
                  size="sm" 
                />
              </div>
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">By Type</p>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>General</span>
                  <span>{binsByType.general} bins</span>
                </div>
                <ProgressBar 
                  value={binsByType.general} 
                  max={bins.length} 
                  size="sm" 
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Recycling</span>
                  <span>{binsByType.recycling} bins</span>
                </div>
                <ProgressBar 
                  value={binsByType.recycling} 
                  max={bins.length} 
                  variant="secondary" 
                  size="sm" 
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Organic</span>
                  <span>{binsByType.organic} bins</span>
                </div>
                <ProgressBar 
                  value={binsByType.organic} 
                  max={bins.length} 
                  variant="success" 
                  size="sm" 
                />
              </div>
            </div>
          </div>
        </div>
      </Card>
      
      <Card title="Vehicle Status">
        <div className="space-y-4">
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Available</span>
                <span>{vehiclesByStatus.available} vehicles</span>
              </div>
              <ProgressBar 
                value={vehiclesByStatus.available} 
                max={vehicles.length} 
                variant="success" 
                size="sm" 
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>On Route</span>
                <span>{vehiclesByStatus.onRoute} vehicles</span>
              </div>
              <ProgressBar 
                value={vehiclesByStatus.onRoute} 
                max={vehicles.length} 
                variant="primary" 
                size="sm" 
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Maintenance</span>
                <span>{vehiclesByStatus.maintenance} vehicles</span>
              </div>
              <ProgressBar 
                value={vehiclesByStatus.maintenance} 
                max={vehicles.length} 
                variant="warning" 
                size="sm" 
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Full</span>
                <span>{vehiclesByStatus.full} vehicles</span>
              </div>
              <ProgressBar 
                value={vehiclesByStatus.full} 
                max={vehicles.length} 
                variant="danger" 
                size="sm" 
              />
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">Fleet Utilization</p>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              {Math.round((vehiclesByStatus.onRoute / vehicles.length) * 100)}%
            </div>
            <p className="text-xs text-gray-500">
              {vehiclesByStatus.onRoute} of {vehicles.length} vehicles currently on route
            </p>
          </div>
        </div>
      </Card>
      
      <Card title="Route Status">
        <div className="space-y-4">
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Planned</span>
                <span>{routesByStatus.planned} routes</span>
              </div>
              <ProgressBar 
                value={routesByStatus.planned} 
                max={routes.length} 
                variant="secondary" 
                size="sm" 
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>In Progress</span>
                <span>{routesByStatus.inProgress} routes</span>
              </div>
              <ProgressBar 
                value={routesByStatus.inProgress} 
                max={routes.length} 
                variant="primary" 
                size="sm" 
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Completed</span>
                <span>{routesByStatus.completed} routes</span>
              </div>
              <ProgressBar 
                value={routesByStatus.completed} 
                max={routes.length} 
                variant="success" 
                size="sm" 
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Cancelled</span>
                <span>{routesByStatus.cancelled} routes</span>
              </div>
              <ProgressBar 
                value={routesByStatus.cancelled} 
                max={routes.length} 
                variant="danger" 
                size="sm" 
              />
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">Today's Progress</p>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              {Math.round((routesByStatus.completed / (routesByStatus.planned + routesByStatus.inProgress + routesByStatus.completed)) * 100 || 0)}%
            </div>
            <p className="text-xs text-gray-500">
              {routesByStatus.completed} of {routesByStatus.planned + routesByStatus.inProgress + routesByStatus.completed} routes completed
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StatusSummary;