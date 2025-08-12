import React from 'react';
import BookingForm from '../components/BookingForm';

export default function FreelanceProfile(){
  // Minimal stub: fetch profile by id in real app
  const profile = { name: 'Alice Data', hourly_rate_cents: 6000 };
  return (
    <div>
      <h2 className="text-2xl">{profile.name}</h2>
      <p>Tarif: ${(profile.hourly_rate_cents/100).toFixed(2)}/h</p>
      <BookingForm freelancerId="sample-id" />
    </div>
  );
}
