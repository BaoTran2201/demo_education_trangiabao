import React from 'react';
import { Link } from 'react-router-dom';

export default function PackageCard({ p }) {
  const pricePerLesson = (p.price / p.lessons).toFixed(2);
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow p-5 flex flex-col gap-2 hover:shadow-md transition">
      <div className="text-lg font-bold text-blue-700">{p.name}</div>
      <div className="text-gray-700">{p.lessons} lessons × {p.minutes} mins</div>
      <div className="text-sm text-gray-500">Total: <span className="font-semibold text-green-700">${p.price}</span> <span className="text-xs">(≈ ${pricePerLesson}/lesson)</span></div>
      <Link to={`/checkout/${p.id}`} className="inline-block px-4 py-1 bg-green-600 hover:bg-green-700 text-white rounded shadow text-sm font-semibold transition mt-2">Buy now</Link>
    </div>
  );
}
