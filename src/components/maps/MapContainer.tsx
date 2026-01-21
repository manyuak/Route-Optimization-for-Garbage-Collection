import React, { useState, useEffect } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer, Marker, Popup, Polyline, useMap, CircleMarker, Tooltip } from 'react-leaflet';
import { Icon, LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Bin, Vehicle, Route, TrafficCondition } from '../../types';
import { createRouteGeoJSON } from '../../utils/routeOptimization';
import Card from '../ui/Card';

// Fix for marker icons not showing
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix for default icon not showing
const DefaultIcon = new Icon({
  iconRetinaUrl: iconRetinaUrl,
  iconUrl: iconUrl,
  shadowUrl: shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

interface MapProps {
  bins: Bin[];
  vehicles: Vehicle[];
  routes: Route[];
  trafficConditions: TrafficCondition[];
  selectedRoute?: Route | null;
}

// Component to recenter map when props change
const MapCenterer: React.FC<{ center: LatLngExpression }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

const MapComponent: React.FC<MapProps> = ({ bins, vehicles, routes, trafficConditions, selectedRoute }) => {
  // Default center (San Francisco)
  const defaultCenter: LatLngExpression = [37.7749, -122.4194];
  
  // Get center position based on selected route or default
  const getCenterPosition = (): LatLngExpression => {
    if (selectedRoute) {
      const vehicle = vehicles.find(v => v.id === selectedRoute.vehicleId);
      if (vehicle) {
        return [vehicle.location.lat, vehicle.location.lng];
      }
    }
    return defaultCenter;
  };
  
  // Determine bin marker color based on fill level
  const getBinColor = (fillLevel: number) => {
    if (fillLevel > 85) return 'red';
    if (fillLevel > 60) return 'orange';
    if (fillLevel > 40) return 'yellow';
    return 'green';
  };
  
  // Determine vehicle marker color based on status
  const getVehicleColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'green';
      case 'on_route':
        return 'blue';
      case 'maintenance':
        return 'orange';
      case 'full':
        return 'red';
      default:
        return 'gray';
    }
  };
  
  // Get traffic color based on level
  const getTrafficColor = (level: string) => {
    switch (level) {
      case 'low':
        return '#FCD34D'; // Yellow
      case 'medium':
        return '#F97316'; // Orange
      case 'high':
        return '#EF4444'; // Red
      case 'severe':
        return '#7F1D1D'; // Dark red
      default:
        return '#FCD34D';
    }
  };
  
  // Filter bins to show based on selection
  const visibleBins = selectedRoute 
    ? bins.filter(bin => selectedRoute.stops.some(stop => stop.binId === bin.id))
    : bins;
  
  // Filter vehicles to show based on selection
  const visibleVehicles = selectedRoute
    ? vehicles.filter(vehicle => vehicle.id === selectedRoute.vehicleId)
    : vehicles;
  
  // Create route polylines
  const routePolylines = selectedRoute
    ? [selectedRoute].map(route => {
        const geoJSON = createRouteGeoJSON(route, bins, vehicles);
        if (!geoJSON) return null;
        
        const coordinates = geoJSON.geometry.coordinates.map(
          coord => [coord[1], coord[0]] as LatLngExpression
        );
        
        return {
          id: route.id,
          coordinates,
          color: '#3B82F6',
          weight: 4,
          opacity: 0.7
        };
      }).filter(Boolean)
    : routes.map(route => {
        const geoJSON = createRouteGeoJSON(route, bins, vehicles);
        if (!geoJSON) return null;
        
        const coordinates = geoJSON.geometry.coordinates.map(
          coord => [coord[1], coord[0]] as LatLngExpression
        );
        
        return {
          id: route.id,
          coordinates,
          color: '#3B82F6',
          weight: 3,
          opacity: 0.5
        };
      }).filter(Boolean);
  
  return (
    <Card className="h-full overflow-hidden">
      <LeafletMapContainer 
        center={getCenterPosition()} 
        zoom={13} 
        style={{ height: "100%", minHeight: "600px", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapCenterer center={getCenterPosition()} />
        
        {/* Render traffic conditions */}
        {trafficConditions.map(traffic => (
          <CircleMarker
            key={`traffic-${traffic.location.lat}-${traffic.location.lng}`}
            center={[traffic.location.lat, traffic.location.lng]}
            radius={Math.min(traffic.radius / 200, 100)} // Scale radius for display
            pathOptions={{ 
              fillColor: getTrafficColor(traffic.level),
              fillOpacity: 0.3,
              weight: 1,
              color: getTrafficColor(traffic.level)
            }}
          >
            <Tooltip direction="top" permanent>
              <div>
                <span className="font-semibold">{traffic.level.toUpperCase()} Traffic</span>
                <p className="text-xs">{traffic.description}</p>
              </div>
            </Tooltip>
          </CircleMarker>
        ))}
        
        {/* Render bin markers */}
        {visibleBins.map(bin => (
          <CircleMarker
            key={bin.id}
            center={[bin.location.lat, bin.location.lng]}
            radius={6}
            pathOptions={{ 
              fillColor: getBinColor(bin.fillLevel),
              color: getBinColor(bin.fillLevel),
              fillOpacity: 0.7,
              weight: 1
            }}
          >
            <Popup>
              <div className="font-semibold">Bin {bin.id}</div>
              <p>Fill Level: {bin.fillLevel}%</p>
              <p>Type: {bin.type}</p>
              <p>Address: {bin.address}</p>
              <p>Last Collected: {new Date(bin.lastCollected).toLocaleDateString()}</p>
            </Popup>
          </CircleMarker>
        ))}
        
        {/* Render vehicle markers */}
        {visibleVehicles.map(vehicle => (
          <CircleMarker
            key={vehicle.id}
            center={[vehicle.location.lat, vehicle.location.lng]}
            radius={8}
            pathOptions={{ 
              fillColor: getVehicleColor(vehicle.status),
              color: '#000',
              fillOpacity: 0.9,
              weight: 1
            }}
          >
            <Popup>
              <div className="font-semibold">{vehicle.name}</div>
              <p>Status: {vehicle.status}</p>
              <p>Capacity: {vehicle.currentCapacity}/{vehicle.capacity} m³</p>
              <p>Fuel: {vehicle.fuelLevel}%</p>
              <p>Driver: {vehicle.driver || 'Unassigned'}</p>
            </Popup>
            <Tooltip direction="top" permanent>
              {vehicle.name}
            </Tooltip>
          </CircleMarker>
        ))}
        
        {/* Render route polylines */}
        {routePolylines.map(route => route && (
          <Polyline
            key={route.id}
            positions={route.coordinates}
            color={route.color}
            weight={route.weight}
            opacity={route.opacity}
          />
        ))}
      </LeafletMapContainer>
    </Card>
  );
};

export default MapComponent;