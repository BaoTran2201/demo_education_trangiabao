import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function DashboardStudent() {
  const [trials, setTrials] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const run = async () => {
      const t = await api.get('/trials/me');
      setTrials(t.data || []);
      const o = await api.get('/orders/me');
      setOrders(o.data || []);
    };
    run().catch(console.error);
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8 flex flex-col gap-8">
      <h2 className="text-2xl font-bold mb-2 text-blue-700 text-center">My Dashboard</h2>
      <section>
        <h3 className="text-lg font-semibold mb-2 text-blue-600">Trial lessons</h3>
        <ul className="space-y-2">
          {trials.map((x) => (
            <li key={x.id} className="bg-blue-50 rounded p-3 flex flex-col md:flex-row md:items-center gap-2">
              <span className="font-semibold">#{x.id}</span>
              <span>teacher {x.teacherId}</span>
              <span>{new Date(x.slot).toLocaleString()}</span>
              <span className="text-sm text-gray-600">{x.status}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="text-lg font-semibold mb-2 text-blue-600">Orders</h3>
        <ul className="space-y-2">
          {orders.map((o) => (
            <li key={o.id} className="bg-green-50 rounded p-3 flex flex-col md:flex-row md:items-center gap-2">
              <span className="font-semibold">#{o.id}</span>
              <span>package {o.packageId}</span>
              <span className="text-sm text-gray-600">{o.status}</span>
              <span>{new Date(o.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
