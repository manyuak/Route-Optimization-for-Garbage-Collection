import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import LiveMap from './pages/LiveMap';
import Bins from './pages/Bins';
import Vehicles from './pages/Vehicles';
import RoutesPage from './pages/Routes';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="map" element={<LiveMap />} />
          <Route path="bins" element={<Bins />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="routes" element={<RoutesPage />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="incidents" element={<div className="p-6">Incidents Page (Coming Soon)</div>} />
          <Route path="settings" element={<div className="p-6">Settings Page (Coming Soon)</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;