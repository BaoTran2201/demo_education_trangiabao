import React from 'react';
import { Link } from 'react-router-dom';

export default function TeacherCard({ t }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow p-5 flex flex-col gap-2 hover:shadow-md transition">
      <div className="text-lg font-bold text-blue-700">{t.name}</div>
      <div className="text-gray-700">{t.headline}</div>
      <div className="text-sm text-gray-500">Price/hour: <span className="font-semibold text-blue-600">${t.pricePerHour}</span></div>
      <div className="flex gap-2 flex-wrap mt-1">
        {(t.tags || []).map((tag) => (
          <span key={tag} className="border border-blue-200 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">{tag}</span>
        ))}
      </div>
      <div className="mt-2">
        <Link to={`/teachers/${t.id}`} className="inline-block px-4 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded shadow text-sm font-semibold transition">View profile</Link>
      </div>
    </div>
  );
}
