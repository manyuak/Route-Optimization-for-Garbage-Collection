import React from 'react';
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  changeText?: string;
  icon?: React.ReactNode;
  footer?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeText = 'from last period',
  icon,
  footer
}) => {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        {icon && <div className="text-emerald-600">{icon}</div>}
      </div>
      
      <div className="flex-grow">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        
        <div className="flex items-center mt-2">
          {change > 0 ? (
            <TrendingUp size={16} className="text-green-500 mr-1" />
          ) : (
            <TrendingDown size={16} className="text-red-500 mr-1" />
          )}
          <p className={`text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? `+${change}%` : `${change}%`} {changeText}
          </p>
        </div>
      </div>
      
      {footer && (
        <div className="mt-4 pt-3 border-t border-gray-200">
          <a href="#" className="text-sm text-emerald-600 font-medium flex items-center">
            {footer}
            <ArrowRight size={16} className="ml-1" />
          </a>
        </div>
      )}
    </Card>
  );
};

export default MetricCard;