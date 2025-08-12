import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import { getSoftware, createCheckout } from '../services/api';

export default function SoftwareDetail(){
  const { id } = useParams();
  const [software, setSoftware] = useState(null);

  useEffect(()=>{
    getSoftware(id).then(setSoftware).catch(console.error);
  }, [id]);

  if(!software) return <div>Chargement...</div>;

  async function handleBuy(){
    const session = await createCheckout({ priceId: software.stripe_price_id, type: software.pricing_type });
    // redirect to stripe checkout
    window.location.href = session.url;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">{software.title}</h2>
      <p className="mt-2">{software.description}</p>
      <p className="mt-4">Prix: ${(software.price_cents/100).toFixed(2)}</p>
      <button className="mt-4 px-4 py-2 bg-[#2563EB] text-white rounded" onClick={handleBuy}>Acheter</button>
    </div>
  );
}
