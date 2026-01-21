import React, { useState } from 'react';
import { RefreshCw, PlayCircle, Calendar, Truck, Settings } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface OptimizationPanelProps {
  onOptimize: () => void;
  lastOptimized: string;
  isLoading: boolean;
}

const OptimizationPanel: React.FC<OptimizationPanelProps> = ({
  onOptimize,
  lastOptimized,
  isLoading
}) => {
  const [optimizationSettings, setOptimizationSettings] = useState({
    prioritizeFillLevel: true,
    considerTraffic: true,
    optimizeForFuel: false,
    balanceWorkload: true
  });
  
  const handleToggleSetting = (setting: keyof typeof optimizationSettings) => {
    setOptimizationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };
  
  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <Card title="Route Optimization">
      <div className="flex items-center mb-4 text-sm text-gray-500">
        <RefreshCw size={16} className="mr-2" />
        Last optimized: {formatDateTime(lastOptimized)}
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="prioritize-fill"
            checked={optimizationSettings.prioritizeFillLevel}
            onChange={() => handleToggleSetting('prioritizeFillLevel')}
            className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
          />
          <label htmlFor="prioritize-fill" className="ml-2 block text-sm text-gray-700">
            Prioritize bins with high fill levels
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="consider-traffic"
            checked={optimizationSettings.considerTraffic}
            onChange={() => handleToggleSetting('considerTraffic')}
            className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
          />
          <label htmlFor="consider-traffic" className="ml-2 block text-sm text-gray-700">
            Consider real-time traffic conditions
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="optimize-fuel"
            checked={optimizationSettings.optimizeForFuel}
            onChange={() => handleToggleSetting('optimizeForFuel')}
            className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
          />
          <label htmlFor="optimize-fuel" className="ml-2 block text-sm text-gray-700">
            Optimize for minimum fuel consumption
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="balance-workload"
            checked={optimizationSettings.balanceWorkload}
            onChange={() => handleToggleSetting('balanceWorkload')}
            className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
          />
          <label htmlFor="balance-workload" className="ml-2 block text-sm text-gray-700">
            Balance workload across available vehicles
          </label>
        </div>
      </div>
      
      <div className="flex flex-col space-y-2">
        <Button
          variant="primary"
          onClick={onOptimize}
          disabled={isLoading}
          icon={isLoading ? <RefreshCw className="animate-spin" size={16} /> : <PlayCircle size={16} />}
        >
          {isLoading ? 'Optimizing Routes...' : 'Run Optimization Now'}
        </Button>
        
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={<Calendar size={16} />}
          >
            Schedule
          </Button>
          
          <Button
            variant="secondary"
            size="sm"
            icon={<Settings size={16} />}
          >
            Advanced
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default OptimizationPanel;