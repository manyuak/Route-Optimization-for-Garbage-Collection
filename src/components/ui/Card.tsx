import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-4 ${className}`}>
      {title && <h2 className="text-lg font-semibold mb-3 text-gray-800">{title}</h2>}
      {children}
    </div>
  );
};

export default Card;