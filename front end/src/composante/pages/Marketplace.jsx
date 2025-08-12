import React, {useEffect, useState} from 'react';
import { getSoftwares } from '../services/api';
import SoftwareCard from '../components/SoftwareCard';

export default function Marketplace(){
  const [list, setList] = useState([]);
  useEffect(()=> {
    getSoftwares().then(setList).catch(console.error);
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {list.map(s => <SoftwareCard key={s.id} s={s} />)}
    </div>
  );
}
