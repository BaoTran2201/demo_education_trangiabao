import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="max-w-xl mx-auto mt-20 bg-white rounded-xl shadow-lg p-10 flex flex-col gap-6 items-center">
      <h1 className="text-3xl font-bold text-blue-700 text-center">Learn English 1-1 with the right teacher</h1>
      <p className="text-lg text-gray-700 text-center">Book a 25-minute trial lesson, then choose a learning package that fits you.</p>
      <div className="flex gap-4 mt-4">
        <Link
          to="/teachers"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded shadow"
        >Find Teachers</Link>
        <Link
          to="/packages"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-5 rounded shadow"
        >View Packages</Link>
      </div>
    </div>
  );
}
