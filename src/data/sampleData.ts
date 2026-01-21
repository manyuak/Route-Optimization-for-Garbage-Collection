import { Bin, BinSize, BinType, Vehicle, VehicleStatus, VehicleType, Route, TrafficCondition, PerformanceMetric } from '../types';

// City center coordinates (San Francisco)
const CITY_CENTER = { lat: 37.7749, lng: -122.4194 };

// Generate random coordinates around a center point
const randomCoordinate = (center: { lat: number; lng: number }, radiusKm: number) => {
  const earthRadius = 6371; // km
  const randomDistance = Math.sqrt(Math.random()) * radiusKm;
  const randomAngle = Math.random() * Math.PI * 2;
  
  const latOffset = (randomDistance / earthRadius) * (180 / Math.PI);
  const lngOffset = (randomDistance / earthRadius) * (180 / Math.PI) / Math.cos(center.lat * Math.PI / 180);
  
  return {
    lat: center.lat + latOffset * Math.cos(randomAngle),
    lng: center.lng + lngOffset * Math.sin(randomAngle)
  };
};

// Generate random date within the last n days
const randomDate = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * days));
  return date.toISOString();
};

// Generate bins
export const generateBins = (count: number): Bin[] => {
  const bins: Bin[] = [];
  
  for (let i = 0; i < count; i++) {
    const location = randomCoordinate(CITY_CENTER, 5);
    const type = Object.values(BinType)[Math.floor(Math.random() * Object.values(BinType).length)];
    const size = Object.values(BinSize)[Math.floor(Math.random() * Object.values(BinSize).length)];
    
    bins.push({
      id: `bin-${i + 1}`,
      location,
      address: `${Math.floor(1000 + Math.random() * 9000)} Main St, San Francisco, CA`,
      fillLevel: Math.floor(Math.random() * 101),
      lastCollected: randomDate(14),
      size,
      type,
      priority: Math.floor(Math.random() * 5) + 1
    });
  }
  
  return bins;
};

// Generate vehicles
export const generateVehicles = (count: number): Vehicle[] => {
  const vehicles: Vehicle[] = [];
  const vehicleNames = ["Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot", "Golf", "Hotel", "India", "Juliet"];
  
  for (let i = 0; i < count; i++) {
    const location = randomCoordinate(CITY_CENTER, 8);
    const type = Object.values(VehicleType)[Math.floor(Math.random() * Object.values(VehicleType).length)];
    const status = Object.values(VehicleStatus)[Math.floor(Math.random() * Object.values(VehicleStatus).length)];
    
    const baseCapacity = type === VehicleType.COMPACTOR ? 20 : 15;
    const capacity = baseCapacity + Math.floor(Math.random() * 10);
    const currentCapacity = Math.floor(Math.random() * capacity);
    
    vehicles.push({
      id: `vehicle-${i + 1}`,
      name: vehicleNames[i % vehicleNames.length],
      type,
      capacity,
      currentCapacity,
      fuelLevel: Math.floor(Math.random() * 101),
      location,
      status,
      driver: `Driver ${i + 1}`,
      licensePlate: `WM${Math.floor(1000 + Math.random() * 9000)}`,
      maintenanceDate: randomDate(30)
    });
  }
  
  return vehicles;
};

// Generate routes
export const generateRoutes = (count: number, bins: Bin[], vehicles: Vehicle[]): Route[] => {
  const routes: Route[] = [];
  
  for (let i = 0; i < count; i++) {
    const vehicleId = vehicles[Math.floor(Math.random() * vehicles.length)].id;
    const today = new Date();
    const date = today.toISOString().split('T')[0];
    
    const startHour = 6 + Math.floor(Math.random() * 4);
    const startTime = `${date}T${startHour.toString().padStart(2, '0')}:00:00Z`;
    
    const stopCount = 5 + Math.floor(Math.random() * 16); // 5-20 stops
    const stops = [];
    
    for (let j = 0; j < stopCount; j++) {
      const binId = bins[Math.floor(Math.random() * bins.length)].id;
      const arrivalTime = new Date(new Date(startTime).getTime() + j * 15 * 60000).toISOString();
      
      stops.push({
        binId,
        arrivalTime,
        status: Math.random() > 0.3 ? 'completed' : (Math.random() > 0.5 ? 'pending' : 'skipped'),
        estimatedWeight: 20 + Math.floor(Math.random() * 100)
      });
    }
    
    routes.push({
      id: `route-${i + 1}`,
      vehicleId,
      date,
      startTime,
      endTime: Math.random() > 0.3 ? new Date(new Date(startTime).getTime() + stopCount * 20 * 60000).toISOString() : undefined,
      status: Math.random() > 0.7 ? 'completed' : (Math.random() > 0.5 ? 'in_progress' : 'planned'),
      stops,
      distance: 5 + Math.floor(Math.random() * 20),
      estimatedDuration: stopCount * 15,
      actualDuration: Math.random() > 0.3 ? stopCount * 15 + Math.floor(Math.random() * 60) : undefined,
      fuelConsumption: 10 + Math.floor(Math.random() * 30),
      co2Emission: 20 + Math.floor(Math.random() * 40)
    });
  }
  
  return routes;
};

// Generate traffic conditions
export const generateTrafficConditions = (count: number): TrafficCondition[] => {
  const conditions: TrafficCondition[] = [];
  const levels = ['low', 'medium', 'high', 'severe'] as const;
  
  for (let i = 0; i < count; i++) {
    const location = randomCoordinate(CITY_CENTER, 10);
    const level = levels[Math.floor(Math.random() * levels.length)];
    
    const startTime = new Date();
    startTime.setHours(startTime.getHours() - Math.floor(Math.random() * 5));
    
    const endTime = new Date(startTime);
    endTime.setHours(endTime.getHours() + 1 + Math.floor(Math.random() * 5));
    
    conditions.push({
      location,
      radius: 200 + Math.floor(Math.random() * 800),
      level,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      description: `${level.charAt(0).toUpperCase() + level.slice(1)} traffic due to ${
        Math.random() > 0.5 ? 'construction' : (Math.random() > 0.5 ? 'accident' : 'event')
      }`
    });
  }
  
  return conditions;
};

// Generate performance metrics for the past 30 days
export const generatePerformanceMetrics = (days: number): PerformanceMetric[] => {
  const metrics: PerformanceMetric[] = [];
  const today = new Date();
  
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate a trend where metrics gradually improve over time
    const trendFactor = i / days; // 0 for today, approaching 1 for oldest
    
    metrics.push({
      date: date.toISOString().split('T')[0],
      totalDistance: 100 + Math.floor(Math.random() * 50) - trendFactor * 30,
      totalFuel: 80 + Math.floor(Math.random() * 40) - trendFactor * 25,
      totalCollections: 200 + Math.floor(Math.random() * 100),
      totalWeight: 5000 + Math.floor(Math.random() * 3000),
      costPerTon: 50 + Math.floor(Math.random() * 20) - trendFactor * 15,
      routeEfficiency: 60 + Math.floor(Math.random() * 30) + trendFactor * 10,
      co2Saved: 100 + Math.floor(Math.random() * 100) + trendFactor * 50,
      vehicleUtilization: 65 + Math.floor(Math.random() * 25) + trendFactor * 10
    });
  }
  
  return metrics;
};

// Initialize sample data
export const bins = generateBins(100);
export const vehicles = generateVehicles(10);
export const routes = generateRoutes(20, bins, vehicles);
export const trafficConditions = generateTrafficConditions(8);
export const performanceMetrics = generatePerformanceMetrics(30);

// Function to simulate real-time bin fill level updates
export const updateBinFillLevels = () => {
  return bins.map(bin => {
    // Increase fill level by 0-5%
    let newFillLevel = bin.fillLevel + Math.floor(Math.random() * 6);
    
    // Cap at 100%
    if (newFillLevel > 100) newFillLevel = 100;
    
    return { ...bin, fillLevel: newFillLevel };
  });
};

// Function to simulate vehicle movement
export const updateVehicleLocations = (currentRoutes: Route[]) => {
  return vehicles.map(vehicle => {
    // Find if vehicle is on a route
    const activeRoute = currentRoutes.find(r => r.vehicleId === vehicle.id && r.status === 'in_progress');
    
    if (activeRoute) {
      // Move toward next stop
      const nextStop = activeRoute.stops.find(stop => stop.status === 'pending');
      
      if (nextStop) {
        const bin = bins.find(b => b.id === nextStop.binId);
        
        if (bin) {
          // Move slightly toward bin
          const dx = bin.location.lat - vehicle.location.lat;
          const dy = bin.location.lng - vehicle.location.lng;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 0.001) {
            // Vehicle has reached the bin
            return { ...vehicle, location: bin.location };
          }
          
          // Move 10% closer to the bin
          return {
            ...vehicle,
            location: {
              lat: vehicle.location.lat + dx * 0.1,
              lng: vehicle.location.lng + dy * 0.1
            }
          };
        }
      }
    }
    
    // If not on route or no pending stops, make small random movements
    return {
      ...vehicle,
      location: {
        lat: vehicle.location.lat + (Math.random() - 0.5) * 0.001,
        lng: vehicle.location.lng + (Math.random() - 0.5) * 0.001
      }
    };
  });
};