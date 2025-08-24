import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function DashboardTeacher() {
  const [trials, setTrials] = useState([]);

  const load = async () => {
    const { data } = await api.get('/trials/teaching');
    setTrials(data || []);
  };

  useEffect(() => { load().catch(console.error); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/trials/${id}`, { status });
    await load();
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-8">
      <h2 className="text-2xl font-bold mb-2 text-blue-700 text-center">Teacher Dashboard</h2>
      <ul className="space-y-2">
        {trials.map((x) => (
          <li key={x.id} className="bg-blue-50 rounded p-3 flex flex-col md:flex-row md:items-center gap-2">
            <span className="font-semibold">#{x.id}</span>
            <span>student {x.studentId}</span>
            <span>{new Date(x.slot).toLocaleString()}</span>
            <span className="text-sm text-gray-600">{x.status}</span>
            {x.status === 'pending' && (
              <span className="flex gap-2">
                <button
                  onClick={() => updateStatus(x.id, 'accepted')}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-1 px-3 rounded shadow"
                >Accept</button>
                <button
                  onClick={() => updateStatus(x.id, 'declined')}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded shadow"
                >Decline</button>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
