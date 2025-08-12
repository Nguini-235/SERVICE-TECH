import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import SoftwareDetail from './pages/SoftwareDetail';
import FreelanceProfile from './pages/FreelanceProfile';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/software/:id" element={<SoftwareDetail />} />
          <Route path="/freelance/:id" element={<FreelanceProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <footer className="p-4 text-center text-sm">© Platform</footer>
    </div>
  );
}
