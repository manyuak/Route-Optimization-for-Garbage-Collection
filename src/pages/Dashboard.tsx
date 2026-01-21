import React, { useState, useEffect } from 'react';
import Stats from '../components/dashboard/Stats';
import StatusSummary from '../components/dashboard/StatusSummary';
import OptimizationPanel from '../components/dashboard/OptimizationPanel';
import MapComponent from '../components/maps/MapContainer';
import PerformanceChart from '../components/analytics/PerformanceChart';
import { bins, vehicles, routes, trafficConditions, performanceMetrics, updateBinFillLevels, updateVehicleLocations } from '../data/sampleData';
import { optimizeRoutes } from '../utils/routeOptimization';

const Dashboard: React.FC = () => {
  const [currentBins, setCurrentBins] = useState(bins);
  const [currentVehicles, setCurrentVehicles] = useState(vehicles);
  const [currentRoutes, setCurrentRoutes] = useState(routes);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [lastOptimized, setLastOptimized] = useState(new Date().toISOString());

  // Periodically update bin fill levels and vehicle locations (simulation)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBins(updateBinFillLevels());
      setCurrentVehicles(updateVehicleLocations(currentRoutes));
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [currentRoutes]);

  const handleOptimize = () => {
    setIsOptimizing(true);
    
    // Simulate optimization delay
    setTimeout(() => {
      const optimizedRoutes = optimizeRoutes(currentBins, currentVehicles, currentRoutes, trafficConditions);
      setCurrentRoutes(optimizedRoutes);
      setLastOptimized(new Date().toISOString());
      setIsOptimizing(false);
    }, 2000);
  };

  // Calculate dashboard statistics
  const binsNeedingCollection = currentBins.filter(bin => bin.fillLevel > 70).length;
  const availableVehicles = currentVehicles.filter(v => v.status === 'available').length;
  const activeRoutes = currentRoutes.filter(r => r.status === 'in_progress').length;
  const totalDistance = currentRoutes.reduce((sum, route) => sum + route.distance, 0);
  const fuelSaved = 120.5; // Simulated value
  const co2Reduced = 350.2; // Simulated value
  const incidents = trafficConditions.length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">System Overview</h1>
      
      <Stats
        totalBins={currentBins.length}
        binsNeedingCollection={binsNeedingCollection}
        availableVehicles={availableVehicles}
        activeRoutes={activeRoutes}
        totalDistance={totalDistance}
        fuelSaved={fuelSaved}
        co2Reduced={co2Reduced}
        incidents={incidents}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="h-96 mb-6">
            <MapComponent
              bins={currentBins}
              vehicles={currentVehicles}
              routes={currentRoutes}
              trafficConditions={trafficConditions}
              selectedRoute={selectedRoute}
            />
          </div>
          
          <StatusSummary
            bins={currentBins}
            vehicles={currentVehicles}
            routes={currentRoutes}
          />
        </div>
        
        <div className="space-y-6">
          <OptimizationPanel
            onOptimize={handleOptimize}
            lastOptimized={lastOptimized}
            isLoading={isOptimizing}
          />
          
          <div className="grid grid-cols-1 gap-6">
            <PerformanceChart
              data={performanceMetrics.slice(0, 7)}
              title="Route Efficiency"
              dataKey="routeEfficiency"
              color="#059669"
            />
            
            <PerformanceChart
              data={performanceMetrics.slice(0, 7)}
              title="Resources"
              dataKey="totalFuel"
              color="#F59E0B"
              compareKey="co2Saved"
              compareColor="#3B82F6"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;