import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav className="bg-[#2563EB] text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-lg">TechPlatform</Link>
      <div className="space-x-4">
        <Link to="/marketplace">Marketplace</Link>
        <Link to="/dashboard">Espace client</Link>
      </div>
    </nav>
  );
}
