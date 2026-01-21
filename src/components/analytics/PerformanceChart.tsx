import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PerformanceMetric } from '../../types';
import Card from '../ui/Card';

interface PerformanceChartProps {
  data: PerformanceMetric[];
  title: string;
  dataKey: keyof PerformanceMetric;
  color?: string;
  compareKey?: keyof PerformanceMetric;
  compareColor?: string;
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({
  data,
  title,
  dataKey,
  color = '#059669',
  compareKey,
  compareColor = '#3B82F6'
}) => {
  // Format dates for display
  const formattedData = data.map(item => ({
    ...item,
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }));
  
  // Reverse to show most recent data last (right side of chart)
  const sortedData = [...formattedData].reverse();
  
  // Get nice label for the metric
  const getMetricLabel = (key: keyof PerformanceMetric) => {
    const labels: Record<string, string> = {
      totalDistance: 'Total Distance (km)',
      totalFuel: 'Fuel Used (L)',
      totalCollections: 'Collections',
      totalWeight: 'Waste Collected (kg)',
      costPerTon: 'Cost per Ton ($)',
      routeEfficiency: 'Route Efficiency (%)',
      co2Saved: 'CO2 Saved (kg)',
      vehicleUtilization: 'Vehicle Utilization (%)'
    };
    
    return labels[key as string] || key;
  };
  
  // Format tooltip values
  const formatTooltipValue = (value: number, name: string) => {
    if (name.includes('Efficiency') || name.includes('Utilization')) {
      return `${value.toFixed(1)}%`;
    }
    if (name.includes('CO2')) {
      return `${value.toFixed(1)} kg`;
    }
    if (name.includes('Distance')) {
      return `${value.toFixed(1)} km`;
    }
    if (name.includes('Fuel')) {
      return `${value.toFixed(1)} L`;
    }
    if (name.includes('Cost')) {
      return `$${value.toFixed(2)}`;
    }
    if (name.includes('Weight')) {
      return `${value.toFixed(0)} kg`;
    }
    return value;
  };
  
  return (
    <Card title={title} className="h-full">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={sortedData}
            margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }} 
              tickMargin={10}
              stroke="#9ca3af"
            />
            <YAxis 
              tick={{ fontSize: 12 }} 
              tickMargin={10}
              stroke="#9ca3af"
            />
            <Tooltip 
              formatter={formatTooltipValue}
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey={dataKey as string} 
              name={getMetricLabel(dataKey)}
              stroke={color} 
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
            {compareKey && (
              <Line 
                type="monotone" 
                dataKey={compareKey as string}
                name={getMetricLabel(compareKey)}
                stroke={compareColor} 
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default PerformanceChart;