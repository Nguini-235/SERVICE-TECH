import React from 'react';
import { Link } from 'react-router-dom';

export default function SoftwareCard({s}){
  return (
    <div className="border rounded p-4 shadow-sm">
      <h3 className="font-semibold">{s.title}</h3>
      <p className="text-sm">{s.category}</p>
      <p className="mt-2">${(s.price_cents/100).toFixed(2)}</p>
      <Link to={`/software/${s.id}`} className="inline-block mt-3 text-sm underline">Voir</Link>
    </div>
  )
}
