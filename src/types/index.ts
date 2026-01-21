export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export enum BinSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
}

export enum BinType {
  GENERAL = 'general',
  RECYCLING = 'recycling',
  ORGANIC = 'organic',
}

export interface Bin {
  id: string;
  location: GeoCoordinates;
  address: string;
  fillLevel: number; // 0-100%
  lastCollected: string; // ISO date string
  size: BinSize;
  type: BinType;
  priority: number; // 1-5, with 5 being highest priority
}

export enum VehicleType {
  STANDARD = 'standard',
  COMPACTOR = 'compactor',
  RECYCLING = 'recycling',
}

export enum VehicleStatus {
  AVAILABLE = 'available',
  ON_ROUTE = 'on_route',
  MAINTENANCE = 'maintenance',
  FULL = 'full',
}

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  capacity: number; // in cubic meters
  currentCapacity: number; // how much is currently filled
  fuelLevel: number; // 0-100%
  location: GeoCoordinates;
  status: VehicleStatus;
  driver?: string;
  licensePlate: string;
  maintenanceDate?: string;
}

export interface RouteStop {
  binId: string;
  arrivalTime: string; // ISO date string
  status: 'pending' | 'completed' | 'skipped';
  estimatedWeight: number; // in kg
}

export interface Route {
  id: string;
  vehicleId: string;
  date: string; // ISO date string
  startTime: string;
  endTime?: string;
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled';
  stops: RouteStop[];
  distance: number; // in km
  estimatedDuration: number; // in minutes
  actualDuration?: number; // in minutes
  fuelConsumption: number; // in liters
  co2Emission: number; // in kg
}

export interface TrafficCondition {
  location: GeoCoordinates;
  radius: number; // in meters
  level: 'low' | 'medium' | 'high' | 'severe';
  startTime: string;
  endTime: string;
  description: string;
}

export interface PerformanceMetric {
  date: string;
  totalDistance: number;
  totalFuel: number;
  totalCollections: number;
  totalWeight: number;
  costPerTon: number;
  routeEfficiency: number; // 0-100%
  co2Saved: number;
  vehicleUtilization: number; // 0-100%
}