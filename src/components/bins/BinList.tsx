import React, { useState } from 'react';
import { Search, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { Bin, BinType } from '../../types';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';

interface BinListProps {
  bins: Bin[];
  onSelectBin?: (bin: Bin) => void;
}

const BinList: React.FC<BinListProps> = ({ bins, onSelectBin }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<BinType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'fillLevel' | 'lastCollected'>('fillLevel');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  
  // Filter and sort bins
  const filteredBins = bins
    .filter(bin => 
      (filterType === 'all' || bin.type === filterType) &&
      (bin.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
       bin.address.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'fillLevel') {
        return sortDirection === 'asc' 
          ? a.fillLevel - b.fillLevel
          : b.fillLevel - a.fillLevel;
      } else {
        return sortDirection === 'asc'
          ? new Date(a.lastCollected).getTime() - new Date(b.lastCollected).getTime()
          : new Date(b.lastCollected).getTime() - new Date(a.lastCollected).getTime();
      }
    });
  
  const handleSort = (field: 'fillLevel' | 'lastCollected') => {
    if (sortBy === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDirection('desc');
    }
  };
  
  const getBinTypeVariant = (type: BinType) => {
    switch (type) {
      case BinType.GENERAL:
        return 'primary';
      case BinType.RECYCLING:
        return 'secondary';
      case BinType.ORGANIC:
        return 'success';
      default:
        return 'info';
    }
  };
  
  const getFillLevelVariant = (level: number) => {
    if (level > 85) return 'danger';
    if (level > 60) return 'warning';
    return 'primary';
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  return (
    <Card className="h-full flex flex-col">
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
          <input
            type="text"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full pl-10 p-2.5"
            placeholder="Search bins by ID or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="relative">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full p-2.5"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as BinType | 'all')}
            >
              <option value="all">All Types</option>
              <option value={BinType.GENERAL}>General</option>
              <option value={BinType.RECYCLING}>Recycling</option>
              <option value={BinType.ORGANIC}>Organic</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-grow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bin ID
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('fillLevel')}>
                <div className="flex items-center">
                  Fill Level
                  {sortBy === 'fillLevel' && (
                    sortDirection === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                  )}
                </div>
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('lastCollected')}>
                <div className="flex items-center">
                  Last Collected
                  {sortBy === 'lastCollected' && (
                    sortDirection === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredBins.map((bin) => (
              <tr 
                key={bin.id} 
                className="hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                onClick={() => onSelectBin && onSelectBin(bin)}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {bin.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <Badge variant={getBinTypeVariant(bin.type)}>
                    {bin.type.charAt(0).toUpperCase() + bin.type.slice(1)}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                  {bin.address}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <ProgressBar 
                    value={bin.fillLevel}
                    variant={getFillLevelVariant(bin.fillLevel)}
                    size="sm"
                    className="w-32"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(bin.lastCollected)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-sm text-gray-500">
        Showing {filteredBins.length} of {bins.length} bins
      </div>
    </Card>
  );
};

export default BinList;