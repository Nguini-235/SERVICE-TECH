import React, {useState} from 'react';
import { createBooking } from '../services/api';

export default function BookingForm({freelancerId}){
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(e){
    e.preventDefault();
    setLoading(true);
    try{
      await createBooking({ freelancer_id: freelancerId, start_ts: start, end_ts: end });
      alert('Réservation demandée');
    }catch(e){
      console.error(e);
      alert('Erreur');
    } finally { setLoading(false); }
  }
  return (
    <form onSubmit={submit} className="mt-4">
      <label>Début<input required value={start} onChange={e=>setStart(e.target.value)} type="datetime-local" className="block"/></label>
      <label>Fin<input required value={end} onChange={e=>setEnd(e.target.value)} type="datetime-local" className="block mt-2"/></label>
      <button type="submit" disabled={loading} className="mt-3 px-4 py-2 bg-[#10B981] text-white rounded">Réserver</button>
    </form>
  )
}
