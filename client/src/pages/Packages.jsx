import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import PackageCard from '../components/PackageCard';

export default function Packages() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/packages').then((res) => setItems(res.data || [])).catch(console.error);
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10 flex flex-col gap-8">
      <h2 className="text-3xl font-bold mb-4 text-center text-blue-700">Packages</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {items.map((p) => <PackageCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
