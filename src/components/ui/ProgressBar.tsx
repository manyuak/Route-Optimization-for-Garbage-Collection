import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'success' | 'warning' | 'danger';
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  className = '',
  label,
  showValue = true,
  size = 'md',
  variant = 'primary',
}) => {
  const percentage = Math.min(Math.max(0, value), max) / max * 100;
  
  // Determine color based on variant or value (for dynamic coloring)
  let colorClass = 'bg-emerald-600'; // Default primary color
  
  if (variant === 'success') {
    colorClass = 'bg-green-600';
  } else if (variant === 'warning') {
    colorClass = 'bg-amber-500';
  } else if (variant === 'danger') {
    colorClass = 'bg-red-600';
  } else if (variant === 'primary' && percentage > 85) {
    colorClass = 'bg-red-600';
  } else if (variant === 'primary' && percentage > 60) {
    colorClass = 'bg-amber-500';
  }
  
  // Size classes
  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };
  
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          {showValue && <span className="text-sm font-medium text-gray-500">{value}%</span>}
        </div>
      )}
      
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div
          className={`${colorClass} rounded-full transition-all duration-300 ease-in-out ${sizeClasses[size]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;