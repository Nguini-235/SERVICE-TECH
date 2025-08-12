import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mt-8">Plateforme tout-en-un pour logiciels & services IT</h1>
      <p className="mt-4">Marketplace, freelances, maintenance — tout en un.</p>
      <div className="mt-6">
        <Link to="/marketplace" className="px-4 py-2 bg-[#10B981] text-white rounded">Voir la marketplace</Link>
        <button className="ml-4 px-4 py-2 bg-[#111827] text-white rounded">Devis gratuit</button>
      </div>
    </div>
  )
}
