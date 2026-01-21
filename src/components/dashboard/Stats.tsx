import React from 'react';
import { Truck, Trash2, MapPin, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';

interface StatsProps {
  totalBins: number;
  binsNeedingCollection: number;
  availableVehicles: number;
  activeRoutes: number;
  totalDistance: number;
  fuelSaved: number;
  co2Reduced: number;
  incidents: number;
}

const Stats: React.FC<StatsProps> = ({
  totalBins,
  binsNeedingCollection,
  availableVehicles,
  activeRoutes,
  totalDistance,
  fuelSaved,
  co2Reduced,
  incidents
}) => {
  const stats = [
    {
      name: 'Bins Needing Collection',
      value: binsNeedingCollection,
      total: totalBins,
      icon: <Trash2 className="text-blue-600" size={20} />,
      change: -5.2,
      changeText: 'from yesterday',
    },
    {
      name: 'Available Vehicles',
      value: availableVehicles,
      icon: <Truck className="text-emerald-600" size={20} />,
      change: 0,
      changeText: 'no change',
    },
    {
      name: 'Active Routes',
      value: activeRoutes,
      icon: <MapPin className="text-amber-500" size={20} />,
      change: 1,
      changeText: 'from yesterday',
    },
    {
      name: 'Total Distance',
      value: `${totalDistance.toFixed(1)} km`,
      icon: <MapPin className="text-purple-600" size={20} />,
      change: -12.5,
      changeText: 'from last week',
    },
    {
      name: 'Fuel Saved',
      value: `${fuelSaved.toFixed(1)} L`,
      icon: <TrendingDown className="text-green-600" size={20} />,
      change: 8.2,
      changeText: 'from last week',
    },
    {
      name: 'CO2 Reduced',
      value: `${co2Reduced.toFixed(1)} kg`,
      icon: <TrendingDown className="text-green-600" size={20} />,
      change: 6.8,
      changeText: 'from last week',
    },
    {
      name: 'Active Incidents',
      value: incidents,
      icon: <AlertTriangle className="text-red-500" size={20} />,
      change: -2,
      changeText: 'from yesterday',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.name} className="flex items-center">
          <div className="p-2 rounded-md bg-gray-50">
            {stat.icon}
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">{stat.name}</p>
            <div className="flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              {stat.total && (
                <p className="ml-2 text-sm text-gray-500">of {stat.total}</p>
              )}
            </div>
            <div className="flex items-center mt-1">
              {stat.change > 0 ? (
                <TrendingUp size={14} className="text-green-500 mr-1" />
              ) : stat.change < 0 ? (
                <TrendingDown size={14} className="text-red-500 mr-1" />
              ) : (
                <span className="w-3.5 h-3.5 mr-1 inline-block" />
              )}
              <p className={`text-xs ${stat.change > 0 ? 'text-green-600' : stat.change < 0 ? 'text-red-600' : 'text-gray-500'}`}>
                {stat.change > 0 ? `+${Math.abs(stat.change)}%` : stat.change < 0 ? `-${Math.abs(stat.change)}%` : 'No change'} {stat.changeText}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default Stats;