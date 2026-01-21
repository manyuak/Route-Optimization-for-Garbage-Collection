import React from 'react';
import { Calendar, Download, Filter } from 'lucide-react';
import PerformanceChart from '../components/analytics/PerformanceChart';
import MetricCard from '../components/analytics/MetricCard';
import Button from '../components/ui/Button';
import { performanceMetrics } from '../data/sampleData';

const Analytics: React.FC = () => {
  // Get the most recent metrics
  const latestMetrics = performanceMetrics[0];
  
  // Get the metrics from 7 days ago for comparison
  const previousMetrics = performanceMetrics[6];
  
  // Calculate percentage changes
  const calculateChange = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return Number(((current - previous) / previous * 100).toFixed(1));
  };
  
  const routeEfficiencyChange = calculateChange(
    latestMetrics.routeEfficiency, 
    previousMetrics.routeEfficiency
  );
  
  const costPerTonChange = calculateChange(
    previousMetrics.costPerTon, 
    latestMetrics.costPerTon
  ); // Inverse as lower cost is better
  
  const co2SavedChange = calculateChange(
    latestMetrics.co2Saved,
    previousMetrics.co2Saved
  );
  
  const vehicleUtilizationChange = calculateChange(
    latestMetrics.vehicleUtilization,
    previousMetrics.vehicleUtilization
  );
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Performance Analytics</h1>
        
        <div className="flex gap-2">
          <Button variant="ghost" icon={<Calendar size={16} />}>
            Last 30 Days
          </Button>
          <Button variant="ghost" icon={<Filter size={16} />}>
            Filter
          </Button>
          <Button variant="secondary" icon={<Download size={16} />}>
            Export Report
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Route Efficiency"
          value={`${latestMetrics.routeEfficiency.toFixed(1)}%`}
          change={routeEfficiencyChange}
          changeText="vs last week"
          footer="View details"
        />
        
        <MetricCard
          title="Cost Per Ton"
          value={`$${latestMetrics.costPerTon.toFixed(2)}`}
          change={costPerTonChange}
          changeText="vs last week"
          footer="View details"
        />
        
        <MetricCard
          title="CO2 Saved"
          value={`${latestMetrics.co2Saved.toFixed(1)} kg`}
          change={co2SavedChange}
          changeText="vs last week"
          footer="View details"
        />
        
        <MetricCard
          title="Vehicle Utilization"
          value={`${latestMetrics.vehicleUtilization.toFixed(1)}%`}
          change={vehicleUtilizationChange}
          changeText="vs last week"
          footer="View details"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          data={performanceMetrics}
          title="Route Efficiency Trend"
          dataKey="routeEfficiency"
          color="#059669"
        />
        
        <PerformanceChart
          data={performanceMetrics}
          title="Cost Per Ton"
          dataKey="costPerTon"
          color="#F59E0B"
        />
        
        <PerformanceChart
          data={performanceMetrics}
          title="Environmental Impact"
          dataKey="co2Saved"
          color="#10B981"
        />
        
        <PerformanceChart
          data={performanceMetrics}
          title="Collections & Weight"
          dataKey="totalCollections"
          color="#3B82F6"
          compareKey="totalWeight"
          compareColor="#8B5CF6"
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <PerformanceChart
          data={performanceMetrics}
          title="Resource Usage"
          dataKey="totalDistance"
          color="#F59E0B"
          compareKey="totalFuel"
          compareColor="#EF4444"
        />
      </div>
    </div>
  );
};

export default Analytics;