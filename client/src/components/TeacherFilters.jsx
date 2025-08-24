import React, { useState } from 'react';

export default function TeacherFilters({ onChange }) {
  const [q, setQ] = useState('');
  const [minPrice, setMin] = useState('');
  const [maxPrice, setMax] = useState('');
  const [accent, setAccent] = useState('');

  const apply = () => {
    onChange({
      q: q || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
      accents: accent ? [accent] : undefined,
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-end mb-2">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-600 mb-1">Search</label>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, tag..." className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-200" />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-600 mb-1">Min $</label>
        <input type="number" value={minPrice} onChange={(e) => setMin(e.target.value)} className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-200" />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-600 mb-1">Max $</label>
        <input type="number" value={maxPrice} onChange={(e) => setMax(e.target.value)} className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-200" />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-600 mb-1">Accent</label>
        <input value={accent} onChange={(e) => setAccent(e.target.value)} placeholder="Accent..." className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-200" />
      </div>
      <button onClick={apply} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow transition">Filter</button>
    </div>
  );
}
