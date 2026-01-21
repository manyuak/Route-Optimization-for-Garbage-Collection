import React, { useState } from 'react';
import { PlusCircle, Download, Map as MapIcon } from 'lucide-react';
import BinList from '../components/bins/BinList';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { bins } from '../data/sampleData';
import { Bin } from '../types';
import MapComponent from '../components/maps/MapContainer';
import { vehicles, routes, trafficConditions } from '../data/sampleData';

const Bins: React.FC = () => {
  const [selectedBin, setSelectedBin] = useState<Bin | null>(null);
  
  const handleSelectBin = (bin: Bin) => {
    setSelectedBin(selectedBin?.id === bin.id ? null : bin);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Waste Bins Management</h1>
        
        <div className="flex gap-2">
          <Button variant="ghost" icon={<Download size={16} />}>
            Export
          </Button>
          <Button variant="primary" icon={<PlusCircle size={16} />}>
            Add New Bin
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BinList bins={bins} onSelectBin={handleSelectBin} />
        </div>
        
        <div>
          {selectedBin ? (
            <div className="space-y-6">
              <Card title="Bin Details">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedBin.id}</h3>
                    <p className="text-sm text-gray-500">{selectedBin.address}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Type</p>
                      <p className="font-medium">{selectedBin.type.charAt(0).toUpperCase() + selectedBin.type.slice(1)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Size</p>
                      <p className="font-medium">{selectedBin.size.charAt(0).toUpperCase() + selectedBin.size.slice(1)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Fill Level</p>
                      <p className="font-medium">{selectedBin.fillLevel}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Priority</p>
                      <p className="font-medium">{selectedBin.priority} of 5</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500">Last Collected</p>
                    <p className="font-medium">{formatDate(selectedBin.lastCollected)}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 flex gap-2">
                    <Button size="sm" variant="secondary">Edit</Button>
                    <Button size="sm" variant="danger">Delete</Button>
                  </div>
                </div>
              </Card>
              
              <div className="h-64">
                <MapComponent
                  bins={[selectedBin]}
                  vehicles={[]}
                  routes={[]}
                  trafficConditions={[]}
                />
              </div>
            </div>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <div className="text-center p-6">
                <MapIcon size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No Bin Selected</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Select a bin from the list to view its details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bins;