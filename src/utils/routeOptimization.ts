import { Bin, Vehicle, Route, RouteStop, TrafficCondition } from '../types';

/**
 * A simplified route optimization algorithm that creates routes based on bin priorities
 * and vehicle availability. For a real system, this would use more sophisticated algorithms
 * like genetic algorithms, simulated annealing, or Google OR-Tools.
 */
export const optimizeRoutes = (
  bins: Bin[],
  vehicles: Vehicle[],
  existingRoutes: Route[],
  trafficConditions: TrafficCondition[]
): Route[] => {
  // Filter bins that need collection (fill level > 70%)
  const binsNeedingCollection = bins.filter(bin => bin.fillLevel > 70);
  
  // Sort bins by priority (high to low) and then by fill level (high to low)
  const sortedBins = [...binsNeedingCollection].sort((a, b) => {
    if (a.priority !== b.priority) return b.priority - a.priority;
    return b.fillLevel - a.fillLevel;
  });
  
  // Filter available vehicles
  const availableVehicles = vehicles.filter(vehicle => 
    vehicle.status === 'available' && vehicle.fuelLevel > 20
  );
  
  if (availableVehicles.length === 0 || sortedBins.length === 0) {
    return existingRoutes;
  }
  
  // Create new routes
  const newRoutes: Route[] = [];
  const date = new Date().toISOString().split('T')[0];
  
  // Assign bins to vehicles using a simple heuristic
  for (const vehicle of availableVehicles) {
    // Skip if all bins are assigned
    if (sortedBins.length === 0) break;
    
    // Create a new route for this vehicle
    const stops: RouteStop[] = [];
    let remainingCapacity = vehicle.capacity - vehicle.currentCapacity;
    let estimatedWeight = 0;
    let totalDistance = 0;
    let estimatedDuration = 0;
    
    // Find the closest bin to the vehicle as the starting point
    let currentLocation = vehicle.location;
    
    while (sortedBins.length > 0 && remainingCapacity > 0) {
      // Find closest bin to current location
      let closestBinIndex = 0;
      let closestDistance = Number.MAX_VALUE;
      
      for (let i = 0; i < sortedBins.length; i++) {
        const distance = calculateDistance(currentLocation, sortedBins[i].location);
        
        // Check if this route goes through traffic
        const trafficFactor = checkTraffic(currentLocation, sortedBins[i].location, trafficConditions);
        const adjustedDistance = distance * trafficFactor;
        
        if (adjustedDistance < closestDistance) {
          closestDistance = adjustedDistance;
          closestBinIndex = i;
        }
      }
      
      const bin = sortedBins[closestBinIndex];
      
      // Calculate estimated bin weight based on fill level and size
      const binWeight = calculateBinWeight(bin);
      
      // Check if we have capacity for this bin
      if (binWeight > remainingCapacity) {
        // No capacity for this bin, try another vehicle
        break;
      }
      
      // Update current location and add bin to route
      currentLocation = bin.location;
      totalDistance += closestDistance;
      estimatedDuration += 15; // 15 minutes per stop
      estimatedWeight += binWeight;
      remainingCapacity -= binWeight;
      
      // Calculate arrival time
      const startTime = new Date();
      startTime.setHours(8, 0, 0, 0); // Start at 8 AM
      const arrivalTime = new Date(startTime.getTime() + stops.length * 15 * 60000); // 15 minutes per stop
      
      stops.push({
        binId: bin.id,
        arrivalTime: arrivalTime.toISOString(),
        status: 'pending',
        estimatedWeight: binWeight
      });
      
      // Remove bin from sorted list
      sortedBins.splice(closestBinIndex, 1);
    }
    
    // Only create route if it has stops
    if (stops.length > 0) {
      // Calculate start time (8 AM)
      const startTime = new Date();
      startTime.setHours(8, 0, 0, 0);
      
      newRoutes.push({
        id: `route-${Date.now()}-${vehicle.id}`,
        vehicleId: vehicle.id,
        date,
        startTime: startTime.toISOString(),
        status: 'planned',
        stops,
        distance: totalDistance,
        estimatedDuration,
        fuelConsumption: estimateFuelConsumption(totalDistance, vehicle.type),
        co2Emission: estimateCO2Emission(totalDistance, vehicle.type)
      });
    }
  }
  
  // Return existing routes plus new routes
  return [...existingRoutes, ...newRoutes];
};

// Helper function to calculate distance between two points (Haversine formula)
export const calculateDistance = (point1: { lat: number; lng: number }, point2: { lat: number; lng: number }): number => {
  const R = 6371; // Earth's radius in km
  const dLat = (point2.lat - point1.lat) * Math.PI / 180;
  const dLng = (point2.lng - point1.lng) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) * 
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Check if route goes through traffic area and return a multiplier for distance
const checkTraffic = (
  point1: { lat: number; lng: number }, 
  point2: { lat: number; lng: number }, 
  trafficConditions: TrafficCondition[]
): number => {
  // Default: no traffic penalty
  let maxPenalty = 1.0;
  
  for (const traffic of trafficConditions) {
    // Check if either point is within traffic area
    const distance1 = calculateDistance(point1, traffic.location);
    const distance2 = calculateDistance(point2, traffic.location);
    
    if (distance1 < traffic.radius/1000 || distance2 < traffic.radius/1000) {
      // Apply traffic penalty based on severity
      const penalty = 
        traffic.level === 'low' ? 1.2 :
        traffic.level === 'medium' ? 1.5 :
        traffic.level === 'high' ? 2.0 : 3.0; // severe
      
      // Take the highest penalty if multiple traffic areas apply
      maxPenalty = Math.max(maxPenalty, penalty);
    }
  }
  
  return maxPenalty;
};

// Calculate bin weight based on fill level and size
const calculateBinWeight = (bin: Bin): number => {
  // Base weight in kg
  const baseWeight = 
    bin.size === 'small' ? 50 :
    bin.size === 'medium' ? 100 : 200; // large
  
  // Adjust by fill level
  return baseWeight * (bin.fillLevel / 100);
};

// Estimate fuel consumption based on distance and vehicle type
const estimateFuelConsumption = (distance: number, vehicleType: string): number => {
  // L/100km
  const fuelConsumptionRate = 
    vehicleType === 'standard' ? 25 :
    vehicleType === 'compactor' ? 30 : 20; // recycling
  
  return (distance * fuelConsumptionRate) / 100;
};

// Estimate CO2 emission based on distance and vehicle type
const estimateCO2Emission = (distance: number, vehicleType: string): number => {
  // kg CO2 per km
  const emissionRate = 
    vehicleType === 'standard' ? 0.8 :
    vehicleType === 'compactor' ? 1.0 : 0.7; // recycling
  
  return distance * emissionRate;
};

// Function to convert bins and routes to GeoJSON for map visualization
export const createRouteGeoJSON = (route: Route, bins: Bin[], vehicles: Vehicle[]) => {
  const vehicle = vehicles.find(v => v.id === route.vehicleId);
  
  if (!vehicle || route.stops.length === 0) {
    return null;
  }
  
  // Get coordinates for all stops
  const coordinates: [number, number][] = [
    [vehicle.location.lng, vehicle.location.lat] // Start with vehicle location
  ];
  
  for (const stop of route.stops) {
    const bin = bins.find(b => b.id === stop.binId);
    if (bin) {
      coordinates.push([bin.location.lng, bin.location.lat]);
    }
  }
  
  return {
    type: "Feature",
    properties: {
      id: route.id,
      vehicleId: route.vehicleId
    },
    geometry: {
      type: "LineString",
      coordinates
    }
  };
};